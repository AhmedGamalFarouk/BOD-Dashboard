import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
} from 'chart.js';
import { Bar, Pie, Doughnut } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement
);

// Common chart options
const commonOptions = {
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'top',
      labels: {
        usePointStyle: true,
        padding: 20,
        font: {
          size: 12
        }
      }
    },
    tooltip: {
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      titleColor: '#fff',
      bodyColor: '#fff',
      borderColor: '#2dd4bf',
      borderWidth: 1,
      cornerRadius: 8,
      padding: 12
    }
  }
};

// Color palette for charts
const colors = {
  primary: '#2dd4bf',
  secondary: '#06b6d4',
  success: '#10b981',
  warning: '#f59e0b',
  error: '#ef4444',
  purple: '#8b5cf6',
  pink: '#ec4899',
  indigo: '#6366f1'
};

const backgroundColors = [
  'rgba(45, 212, 191, 0.8)',
  'rgba(6, 182, 212, 0.8)',
  'rgba(16, 185, 129, 0.8)',
  'rgba(245, 158, 11, 0.8)',
  'rgba(239, 68, 68, 0.8)',
  'rgba(139, 92, 246, 0.8)',
  'rgba(236, 72, 153, 0.8)',
  'rgba(99, 102, 241, 0.8)'
];

const borderColors = [
  '#2dd4bf',
  '#06b6d4',
  '#10b981',
  '#f59e0b',
  '#ef4444',
  '#8b5cf6',
  '#ec4899',
  '#6366f1'
];

// Bar Chart Component
export const BarChart = ({ data, title, height = 400 }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: data.label || 'Data',
        data: data.values,
        backgroundColor: backgroundColors.slice(0, data.values.length),
        borderColor: borderColors.slice(0, data.values.length),
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: {
        display: !!title,
        text: title,
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: 20
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)'
        },
        ticks: {
          font: {
            size: 11
          }
        }
      },
      x: {
        grid: {
          display: false
        },
        ticks: {
          font: {
            size: 11
          }
        }
      }
    }
  };

  return (
    <div style={{ height: `${height}px` }}>
      <Bar data={chartData} options={options} />
    </div>
  );
};

// Pie Chart Component
export const PieChart = ({ data, title, height = 400 }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: data.label || 'Data',
        data: data.values,
        backgroundColor: backgroundColors.slice(0, data.values.length),
        borderColor: borderColors.slice(0, data.values.length),
        borderWidth: 2,
      }
    ]
  };

  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: {
        display: !!title,
        text: title,
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: 20
      }
    }
  };

  return (
    <div style={{ height: `${height}px` }}>
      <Pie data={chartData} options={options} />
    </div>
  );
};

// Doughnut Chart Component
export const DoughnutChart = ({ data, title, height = 400 }) => {
  const chartData = {
    labels: data.labels,
    datasets: [
      {
        label: data.label || 'Data',
        data: data.values,
        backgroundColor: backgroundColors.slice(0, data.values.length),
        borderColor: borderColors.slice(0, data.values.length),
        borderWidth: 2,
      }
    ]
  };

  const options = {
    ...commonOptions,
    plugins: {
      ...commonOptions.plugins,
      title: {
        display: !!title,
        text: title,
        font: {
          size: 16,
          weight: 'bold'
        },
        padding: 20
      }
    },
    cutout: '60%'
  };

  return (
    <div style={{ height: `${height}px` }}>
      <Doughnut data={chartData} options={options} />
    </div>
  );
};



// Chart Container Component
export const ChartContainer = ({ children, className = '' }) => {
  return (
    <div className={`bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 ${className}`}>
      {children}
    </div>
  );
};

// Export all components
export default {
  BarChart,
  PieChart,
  DoughnutChart,
  ChartContainer
};