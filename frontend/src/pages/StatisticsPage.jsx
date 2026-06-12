import { useEffect, useState } from "react";

import { calculateStats, generateRecommendations} from "../utils/statistics";

import { generateStatisticsPDF } from "../utils/pdfGenerator";

import Recommendations
from "../components/statistics/Recommendations";

import MoodDistribution
from "../components/statistics/MoodDistribution";

import StatCard
from "../components/statistics/StatCard";

import { API_URL }
from "../config/api";

const defaultStats = {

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

function StatisticsPage() {

  const [stats, setStats] =
    useState(defaultStats);

  useEffect(() => {

    fetchStats();

  }, []);

  const fetchStats = async () => {

    try {

      const response =
        await fetch(
          `${API_URL}/mood/history`
        );

      const data =
        await response.json();

      const calculatedStats =
        calculateStats(data);

      setStats(
        calculatedStats
      );

    } catch (error) {

      console.error(
        "Statistics loading error:",
        error
      );

    }

  };

  const recommendations =
    generateRecommendations(stats);

  return (

    <div className="
      flex-1
      bg-gray-900
      text-white
      overflow-y-auto
    ">

      <div className="
        max-w-5xl
        mx-auto
        px-4
        py-8
        space-y-8
      ">

        {/* HEADER */}

        <div className="
          flex
          items-center
          justify-between
          gap-4
          flex-wrap
        ">

          <div>

            <div className="
              text-3xl
              font-bold
              tracking-tight
            ">
              Статистика
            </div>

            <div className="
              text-sm
              text-gray-400
              mt-1
            ">
              Аналіз емоційного стану
            </div>

          </div>

          <button
            onClick={() =>
              generateStatisticsPDF(stats)
            }
            className="
              bg-blue-600
              hover:bg-blue-500
              transition
              px-5
              py-3
              rounded-2xl
              font-medium
              shadow-lg
              whitespace-nowrap
            "
          >
            📄 Завантажити PDF
          </button>

        </div>

        {/* MAIN STATS */}

        <div className="
          grid
          grid-cols-1
          sm:grid-cols-2
          lg:grid-cols-3
          gap-5
        ">

          <StatCard
            title="Всього записів"
            value={stats.totalRecords}
          />

          <StatCard
            title="Днів використання"
            value={stats.uniqueDays}
          />

          <StatCard
            title="Найчастіший настрій"
            value={stats.mostCommonMood}
          />

          <StatCard
            title="Поточна серія"
            value={`${stats.currentStreak} днів`}
          />

          <StatCard
            title="Найдовша серія"
            value={`${stats.maxStreak} днів`}
          />

          <StatCard
            title="Найдовша перерва"
            value={`${stats.longestBreak} днів`}
          />

        </div>

        {/* MOOD DISTRIBUTION */}

        <div className="
          bg-gray-800/40
          border
          border-gray-800
          rounded-2xl
          p-6
        ">

          <MoodDistribution
            moodDistribution={
              stats.moodDistribution
            }
          />

        </div>

        {/* EMOTIONAL BALANCE */}

        <div className="
          bg-gray-800/40
          border
          border-gray-800
          rounded-2xl
          p-6
        ">

          <div className="
            text-lg
            font-semibold
            mb-4
          ">
            Емоційний баланс
          </div>

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-2
            gap-4
            max-w-md
          ">

            <StatCard
              title="Позитивні"
              value={`${stats.positivePercent}%`}
            />

            <StatCard
              title="Негативні"
              value={`${stats.negativePercent}%`}
            />

          </div>

        </div>

        {/* PERIOD ACTIVITY */}

        <div className="
          bg-gray-800/40
          border
          border-gray-800
          rounded-2xl
          p-6
        ">

          <div className="
            text-lg
            font-semibold
            mb-4
          ">
            Активність за періодами дня
          </div>

          <div className="
            grid
            grid-cols-1
            sm:grid-cols-3
            gap-4
            max-w-2xl
          ">

            <StatCard
              title="🌅 Ранок"
              value={
                stats.periodActivity.ранок
              }
            />

            <StatCard
              title="☀️ День"
              value={
                stats.periodActivity.день
              }
            />

            <StatCard
              title="🌙 Вечір"
              value={
                stats.periodActivity.вечір
              }
            />

          </div>

        </div>

        {/* RECOMMENDATIONS */}

        <div className="
          bg-gray-800/40
          border
          border-gray-800
          rounded-2xl
          p-6
        ">

          <Recommendations
            recommendations={
              recommendations
            }
          />

        </div>

      </div>

    </div>

  );

}

export default StatisticsPage;