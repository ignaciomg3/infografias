



import { useRef, useEffect } from 'react';
import { Chart } from 'chart.js/auto';

// Define chart colors
const chartColors = {
  pink: '#f72585',
  blue: '#4361ee',
  lightBlue: '#4cc9f0',
  text: '#333333',
  grid: '#e0e0e0'
};

// Tooltip callback function
const tooltipTitleCallback = (tooltipItems) => {
  return tooltipItems[0]?.label || '';
};

// --- 4. Componente Gráfico: Radar Chart ---
const SkillRadarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const ctx = chartRef.current?.getContext('2d');
    if (!ctx) return;

    const chartInstance = new Chart(ctx, {
      type: 'radar',
      data: {
        labels: [
          'Programación',
          'Infra Cloud',
          'Análisis de Datos',
          'Seguridad',
          'DevOps',
          'Diseño UX/UI',
        ],
        datasets: [
          {
            label: 'Ingeniero AI/ML',
            data: [9, 4, 10, 3, 5, 2],
            backgroundColor: 'rgba(247, 37, 133, 0.2)',
            borderColor: chartColors.pink,
            borderWidth: 2,
            pointBackgroundColor: chartColors.pink,
          },
          {
            label: 'Arquitecto Cloud',
            data: [5, 10, 6, 7, 9, 1],
            backgroundColor: 'rgba(67, 97, 238, 0.2)',
            borderColor: chartColors.blue,
            borderWidth: 2,
            pointBackgroundColor: chartColors.blue,
          },
          {
            label: 'Desarrollador Full-Stack',
            data: [8, 6, 5, 4, 7, 7],
            backgroundColor: 'rgba(76, 201, 240, 0.2)',
            borderColor: chartColors.lightBlue,
            borderWidth: 2,
            pointBackgroundColor: chartColors.lightBlue,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          tooltip: {
            callbacks: {
              title: tooltipTitleCallback,
            },
          },
          legend: {
            position: 'bottom',
            labels: {
              color: chartColors.text,
              font: {
                size: 14,
              },
            },
          },
        },
        scales: {
          r: {
            angleLines: {
              color: chartColors.grid,
            },
            grid: {
              color: chartColors.grid,
            },
            pointLabels: {
              color: chartColors.text,
              font: {
                size: 12,
              },
            },
            ticks: {
              backdropColor: 'transparent',
              color: chartColors.text,
              stepSize: 2,
            },
          },
        },
      },
    });

    return () => {
      chartInstance.destroy();
    };
  }, []);

  return (
    <div className="chart-container radar-chart-container">
      <canvas ref={chartRef}></canvas>
    </div>
  );
};

export default SkillRadarChart;