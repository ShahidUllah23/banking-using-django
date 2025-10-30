"use client";

import React from "react";
import { Doughnut } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

// Register chart elements globally
ChartJS.register(ArcElement, Tooltip, Legend);

type DoughnutChartProps = {
  accounts?: any[];
};

const DoughnutChart = ({ accounts }: DoughnutChartProps) => {
  const data = {
    labels: ["UBL", "HBL", "Meezan"], // still required for tooltips
    datasets: [
      {
        label: "Banks",
        data: [1250, 3400, 2800],
        backgroundColor: ["#0179FE", "#4893FF", "#A5D8FF"],
        borderColor: "#ffffff",
        borderWidth: 2,
        hoverOffset: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "70%", // center hole
    plugins: {
      legend: {
        display: false, // 🚫 Hide labels below the chart
      },
      tooltip: {
        backgroundColor: "#1f2937", // gray-800
        titleColor: "#fff",
        bodyColor: "#fff",
        cornerRadius: 6,
        displayColors: true,
      },
    },
    animation: {
      animateRotate: true,
      animateScale: true,
    },
  };

  return (
    <div className="flex flex-col items-center justify-center mx-auto">
      <div className="">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
};

export default DoughnutChart;
