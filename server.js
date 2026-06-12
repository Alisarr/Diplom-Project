require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");


const app = express();

const OpenAI = require("openai");

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Server is running");
});


const generateChatTitle = async (userMessage) => {
  try {
    console.log("Generating title...");

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content:
              "Створи коротку назву чату (максимум 4 слова). Без лапок.",
          },
          {
            role: "user",
            content: userMessage,
          },
        ],
        max_tokens: 10,
        temperature: 0.5,
      });

    const title =
      completion.choices[0].message.content
        .trim();

    console.log("Generated title:", title);

    return title;

  } catch (error) {
    console.error("Title generation error:");
    console.error(error.message);

    return "Новий чат";
  }
};

app.post("/message", async (req, res) => {
    try {
        const { user_message, session_id } = req.body;

        // проверяем — первое ли это сообщение

const check = await pool.query(
  `
  SELECT COUNT(*) 
  FROM messages
  WHERE session_id = $1
  `,
  [session_id]
);

const messageCount = parseInt(
  check.rows[0].count
);  

        // запрос к AI
        const completion = await openai.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [
                {
                    role: "system",
                    content: "Ти психологічний асистент, який підтримує користувача."
                },
                {
                    role: "user",
                    content: user_message
                }
            ]
        });

        const aiResponse =
            completion.choices[0].message.content;

        // сохранение в базу
       await pool.query(
      `
      INSERT INTO messages (
        session_id,
        user_id,
        user_message,
        ai_response
      )
      VALUES ($1, $2, $3, $4)
      `,
      [
        session_id,
        1,
        user_message,
        aiResponse
      ]
    );

    // ВАЖНО — генерация названия

    if (messageCount === 0) {
      console.log("First message detected");
      const title =
        await generateChatTitle(
          user_message
        );

        console.log("Updating session:", session_id);
        console.log("Title to save:", title);

      await pool.query(
        `
        UPDATE chat_sessions
        SET title = $1
        WHERE id = $2
        `,
        [title, session_id]
      );
    }

    res.json({
      ai_response: aiResponse
    });

  } catch (error) {
    console.error(error);
    res.status(500).send("Database error");
  }
});

app.post("/sessions", async (req, res) => {
  try {
    const result = await pool.query(
      "INSERT INTO chat_sessions (title) VALUES ($1) RETURNING *",
      ["Новий чат"]
    );

    res.json(result.rows[0]);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error creating session");
  }
});

app.get("/sessions", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM chat_sessions ORDER BY created_at DESC"
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching sessions");
  }
});

app.get("/messages/:sessionId", async (req, res) => {
  try {
    const sessionId = req.params.sessionId;

    const result = await pool.query(
      `
      SELECT *
      FROM messages
      WHERE session_id = $1
      ORDER BY created_at ASC
      `,
      [sessionId]
    );

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching messages");
  }
});
const PORT = 3000;

app.delete("/sessions/:id", async (req, res) => {
  try {
    const sessionId = req.params.id;

    // сначала удаляем сообщения

    await pool.query(
      `
      DELETE FROM messages
      WHERE session_id = $1
      `,
      [sessionId]
    );

    // потом удаляем сам чат

    await pool.query(
      `
      DELETE FROM chat_sessions
      WHERE id = $1
      `,
      [sessionId]
    );

    res.json({ success: true });

  } catch (error) {
    console.error(error);
    res.status(500).send("Error deleting session");
  }
});

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});

app.put("/sessions/:id/title", async (req, res) => {
  try {
    const sessionId = req.params.id;
    const { title } = req.body;

    await pool.query(
      `
      UPDATE chat_sessions
      SET title = $1
      WHERE id = $2
      `,
      [title, sessionId]
    );

    res.json({ success: true });

  } catch (error) {
    console.error(error);
    res.status(500).send("Error updating title");
  }
});


// server.js

function getCurrentPeriod() {

  const now = new Date();

  const localTime =
    new Date(
      now.toLocaleString(
        "en-US",
        { timeZone: "Europe/Kyiv" }
      )
    );

  const hour = localTime.getHours();

  if (hour >= 6 && hour < 12)
    return "ранок";

  if (hour >= 12 && hour < 18)
    return "день";

  return "вечір";
}

app.post("/mood", async (req, res) => {
  try {

    const { mood } = req.body;

    const period = getCurrentPeriod();

    console.log("Current period:", period);

    // проверяем — есть ли запись уже

    const check = await pool.query(
      `
      SELECT *
      FROM mood_logs
      WHERE user_id = $1
      AND period = $2
      AND created_at::date = CURRENT_DATE
      `,
      [1, period]
    );

    if (check.rows.length > 0) {

      return res.json({
        success: false,
        message:
          "Настрій вже записаний у цей період"
      });

    }

    // сохраняем настроение

    await pool.query(
      `
      INSERT INTO mood_logs(
        user_id,
        mood,
        period
      )
      VALUES ($1, $2, $3)
      `,
      [1, mood, period]
    );

    res.json({
      success: true,
      period: period
    });

  } catch (error) {

    console.error(error);

    res.status(500).send(
      "Error saving mood"
    );

  }
});

app.get("/mood/history", async (req, res) => {
  try {

    const result = await pool.query(`
      SELECT
      created_at AS date,
      period,
      mood
      FROM mood_logs
      WHERE created_at >= NOW() - INTERVAL '30 days'
      ORDER BY created_at ASC;
    `);

    res.json(result.rows);

  } catch (error) {
    console.error(error);
    res.status(500).send("Error fetching mood history");
  }
});