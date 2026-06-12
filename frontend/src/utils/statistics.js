export const calculateCurrentStreak = (data) => {

    const dates = [
      ...new Set(
        data.map(
          item =>
            item.date.split("T")[0]
        )
      )
    ]
    .sort()
    .reverse();

    let streak = 0;

    const today =
      new Date();

    for (let date of dates) {

      const check =
        new Date(date);

      const diff =
        Math.floor(
          (today - check)
          /
          (1000 * 60 * 60 * 24)
        );

      if (diff === streak) {

        streak++;

      } else {

        break;

      }

    }

    return streak;

  };

export const calculateMaxStreak = (data) => {

    const dates = [
      ...new Set(
        data.map(
          item =>
            item.date.split("T")[0]
        )
      )
    ].sort();

    let max = 0;
    let current = 1;

    for (let i = 1; i < dates.length; i++) {

      const prev =
        new Date(
          dates[i - 1]
        );

      const curr =
        new Date(
          dates[i]
        );

      const diff =
        Math.floor(
          (curr - prev)
          /
          (1000 * 60 * 60 * 24)
        );

      if (diff === 1) {

        current++;

      } else {

        max =
          Math.max(
            max,
            current
          );

        current = 1;

      }

    }

    return Math.max(
      max,
      current
    );

  };

export const calculateLongestBreak = (data) => {

  if (!data.length)
    return 0;

  const dates = [
    ...new Set(
      data.map(
        item =>
          item.date.split("T")[0]
      )
    )
  ].sort();

  let longestBreak = 0;

  for (
    let i = 1;
    i < dates.length;
    i++
  ) {

    const prev =
      new Date(
        dates[i - 1]
      );

    const curr =
      new Date(
        dates[i]
      );

    const diff =
      Math.floor(
        (curr - prev)
        /
        (1000 * 60 * 60 * 24)
      );

    if (diff > 1) {

      const breakDays =
        diff - 1;

      if (
        breakDays >
        longestBreak
      ) {
        longestBreak =
          breakDays;
      }

    }

  }

  return longestBreak;

 };

 export const calculatePeriodActivity = (data) => {

  let periods = {

    "ранок": 0,
    "день": 0,
    "вечір": 0

  };

  data.forEach(item => {

    if (
      periods[item.period] !==
      undefined
    ) {

      periods[item.period]++;

    }

  });

  return periods;

 };

 export const generateRecommendations = (stats) => {

  const recommendations = [];

  if (
    stats.moodDistribution["Втома"] >= 3
  ) {
    recommendations.push(
      "Ви часто відчуваєте втому — спробуйте зробити перерву або відпочити"
    );
  }

  if (
    stats.moodDistribution["Тривога"] >= 3
  ) {
    recommendations.push(
      "Ви часто відчуваєте тривогу — рекомендуємо пройти тест на тривожність"
    );
  }

  if (
    stats.currentStreak >= 7
  ) {
    recommendations.push(
      "Чудова робота! Ви ведете записи регулярно"
    );
  }

  if (
    stats.longestBreak >= 3
  ) {
    recommendations.push(
      "У вас була довга перерва — варто повернутися до щоденних записів"
    );
  }

  if (
    stats.uniqueDays <= 2
  ) {
    recommendations.push(
      "Спробуйте відмічати настрій щодня для точнішої статистики"
    );
  }

  if (
    recommendations.length === 0
  ) {
    recommendations.push(
      "Ваш стан стабільний — продовжуйте відстежувати самопочуття"
    );
  }

  return recommendations;

 };

 export const calculateStats = (data) => {

   if (!data.length)
  return {
    totalRecords: 0,
    uniqueDays: 0,
    mostCommonMood: "-",
    currentStreak: 0,
    maxStreak: 0,
    longestBreak: 0,
    moodDistribution: {},
    positivePercent: 0,
    negativePercent: 0,

    periodActivity: {
      ранок: 0,
      день: 0,
      вечір: 0
    }
  };

    let moodCount = {};
    let uniqueDays =
      new Set();

    data.forEach(item => {

      moodCount[item.mood] =
        (moodCount[item.mood] || 0) + 1;

      const date =
        item.date.split("T")[0];

      uniqueDays.add(date);

    });


    const positiveMoods = [
  "Радість",
  "Спокій",
  "Мотивація"
];

const negativeMoods = [
  "Тривога",
  "Напруження",
  "Втома"
];

let positiveCount = 0;
let negativeCount = 0;

Object.entries(moodCount)
  .forEach(([mood, count]) => {

    if (
      positiveMoods.includes(mood)
    ) {
      positiveCount += count;
    }

    if (
      negativeMoods.includes(mood)
    ) {
      negativeCount += count;
    }

  });

const total =
  positiveCount + negativeCount;

const positivePercent =
  total
    ? Math.round(
        (positiveCount / total) * 100
      )
    : 0;

const negativePercent =
  total
    ? Math.round(
        (negativeCount / total) * 100
      )
    : 0;

    const mostCommonMood =
      Object.keys(moodCount)
        .reduce((a, b) =>
          moodCount[a] >
          moodCount[b]
            ? a
            : b
        );

    return {

      totalRecords:
        data.length,

      uniqueDays:
        uniqueDays.size,

      mostCommonMood,

      currentStreak:
        calculateCurrentStreak(data),

      maxStreak:
        calculateMaxStreak(data),

     longestBreak:calculateLongestBreak(data),

     moodDistribution: moodCount,

     positivePercent,
     negativePercent,

     periodActivity:calculatePeriodActivity(data)

    };

  };