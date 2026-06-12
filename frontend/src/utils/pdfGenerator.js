import jsPDF from "jspdf";
import "../assets/font/Roboto_Condensed-ExtraLightItalic-normal.js";
import { generateRecommendations }
from "./statistics";

export const generateStatisticsPDF = (stats) => {

  const doc = new jsPDF();

  doc.setFont(
    "Roboto_Condensed-ExtraLightItalic",
    "normal"
  );

  let y = 20;

  // TITLE

  doc.setFontSize(18);

  doc.text(
    "Статистика користувача",
    20,
    y
  );

  y += 15;

  // MAIN STATS

  doc.setFontSize(14);

  doc.text(
    "Основні показники",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  doc.text(
    `Всього записів: ${stats.totalRecords}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Днів використання: ${stats.uniqueDays}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Найчастіший настрій: ${stats.mostCommonMood}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Поточна серія: ${stats.currentStreak} днів`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Найдовша серія: ${stats.maxStreak} днів`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Найдовша перерва: ${stats.longestBreak} днів`,
    20,
    y
  );

  y += 15;

  // MOOD DISTRIBUTION

  doc.setFontSize(14);

  doc.text(
    "Розподіл настроїв",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  Object.entries(
    stats.moodDistribution
  ).forEach(([mood, count]) => {

    doc.text(
      `${mood}: ${count}`,
      20,
      y
    );

    y += 8;

  });

  y += 10;

  // EMOTIONAL BALANCE

  doc.setFontSize(14);

  doc.text(
    "Емоційний баланс",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  doc.text(
    `Позитивні: ${stats.positivePercent}%`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Негативні: ${stats.negativePercent}%`,
    20,
    y
  );

  y += 15;

  // PERIOD ACTIVITY

  doc.setFontSize(14);

  doc.text(
    "Активність за періодами дня",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  doc.text(
    `Ранок: ${stats.periodActivity.ранок}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `День: ${stats.periodActivity.день}`,
    20,
    y
  );

  y += 8;

  doc.text(
    `Вечір: ${stats.periodActivity.вечір}`,
    20,
    y
  );

  y += 15;

  // RECOMMENDATIONS

  const recommendations =
    generateRecommendations(stats);

  doc.setFontSize(14);

  doc.text(
    "Рекомендації",
    20,
    y
  );

  y += 10;

  doc.setFontSize(12);

  recommendations.forEach(rec => {

    doc.text(
      `• ${rec}`,
      20,
      y
    );

    y += 8;

  });

  doc.save(
    "statistics_report.pdf"
  );

};

export const generateChatPDF = (
  messages
) => {

  const doc = new jsPDF();

  doc.setFont(
    "Roboto_Condensed-ExtraLightItalic",
    "normal"
  );

  let y = 20;

  // TITLE

  doc.setFontSize(18);

  doc.text(
    "Розмова з AI психологом",
    20,
    y
  );

  y += 12;

  // DATE

  doc.setFontSize(12);

  const date =
    new Date().toLocaleDateString();

  doc.text(
    `Дата: ${date}`,
    20,
    y
  );

  y += 15;

  // MESSAGES

  messages.forEach((msg) => {

    const sender =
      msg.sender === "user"
        ? "Користувач"
        : "AI";

    const text =
      `${sender}: ${msg.text}`;

    const lines =
      doc.splitTextToSize(
        text,
        170
      );

    doc.text(
      lines,
      20,
      y
    );

    y += lines.length * 8;

    if (y > 270) {

      doc.addPage();

      y = 20;

    }

  });

  doc.save(
    "chat_report.pdf"
  );

};