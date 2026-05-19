'use client';

import React from 'react';
import { Pie, Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { AnalysisResult } from '@/lib/types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

interface DashboardChartsProps {
  analysis: AnalysisResult;
}

const CHART_COLORS = [
  '#FF6384',
  '#36A2EB',
  '#FFCE56',
  '#4BC0C0',
  '#9966FF',
  '#FF9F40',
  '#FF6384',
  '#C9CBCF',
];

export default function DashboardCharts({ analysis }: DashboardChartsProps) {
  const categoryData = {
    labels: Object.keys(analysis.categoryBreakdown),
    datasets: [
      {
        label: 'Amount by Category',
        data: Object.values(analysis.categoryBreakdown).map(c => c.total),
        backgroundColor: CHART_COLORS,
        borderColor: '#fff',
        borderWidth: 2,
      },
    ],
  };

  const merchantData = {
    labels: analysis.topMerchants.map(m => m.name.substring(0, 15)),
    datasets: [
      {
        label: 'Top Merchants',
        data: analysis.topMerchants.map(m => m.total),
        backgroundColor: '#36A2EB',
        borderColor: '#2E5C8A',
        borderWidth: 1,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        display: true,
        position: 'bottom' as const,
      },
    },
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">💰 Spending by Category</h3>
        <Pie data={categoryData} options={chartOptions} />
      </div>

      <div className="bg-white rounded-lg p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">🏪 Top 5 Merchants</h3>
        <Bar data={merchantData} options={chartOptions} />
      </div>
    </div>
  );
}
