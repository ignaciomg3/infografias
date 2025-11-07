import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

// Colores del gráfico
const chartColors = {
  blue: '#4361EE',
  lightBlue: '#4CC9F0',
  pink: '#F72585',
  purple: '#7209B7',
  magenta: '#B5179E',
  text: '#1E293B',
  grid: '#E2E8F0',
};

// Función para dividir labels largos
function wrapLabels(label, maxWidth) {
  if (label.length <= maxWidth) {
    return label;
  }
  const words = label.split(' ');
  let lines = [];
  let currentLine = '';
  for (let i = 0; i < words.length; i++) {
    let word = words[i];
    let testLine = currentLine.length === 0 ? word : currentLine + ' ' + word;
    if (testLine.length > maxWidth && i > 0) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  }
  lines.push(currentLine);
  return lines;
}

// Función para tooltip
function tooltipTitleCallback(tooltipItems) {
  const item = tooltipItems[0];
  let label = item.chart.data.labels[item.dataIndex];
  if (Array.isArray(label)) {
    return label.join(' ');
  } else {
    return label;
  }
}

// Componente del gráfico de barras
const DemandBarChart = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    const barChartLabels = [
      'AI/ML Engineer',
      'Cloud Solutions Architect',
      'Cybersecurity Analyst',
      'Data Engineer',
      'Full-Stack Developer',
    ];
    const wrappedBarLabels = barChartLabels.map((label) => wrapLabels(label, 16));

    const ctx = chartRef.current?.getContext('2d');
    if (!ctx) return;

    const chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: wrappedBarLabels,
        datasets: [
          {
            label: 'Demanda Relativa del Mercado',
            data: [30, 28, 20, 18, 14],
            backgroundColor: [
              chartColors.blue,
              chartColors.lightBlue,
              chartColors.purple,
              chartColors.magenta,
              chartColors.pink,
            ],
            borderColor: '#ffffff',
            borderWidth: 2,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: false,
          },
          tooltip: {
            callbacks: {
              title: tooltipTitleCallback,
            },
          },
        },
        scales: {
          x: {
            grid: {
              color: chartColors.grid,
            },
            ticks: {
              color: chartColors.text,
            },
          },
          y: {
            grid: {
              display: false,
            },
            ticks: {
              color: chartColors.text,
              font: {
                size: 14,
              },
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
    <div className="chart-container">
      <canvas ref={chartRef}></canvas>
      <style jsx>{`
        .chart-container {
          position: relative;
          width: 100%;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
          height: 350px;
          max-height: 400px;
        }
        @media (min-width: 768px) {
          .chart-container {
            height: 400px;
            max-width: 90%;
          }
        }
      `}</style>
    </div>
  );
};

export default DemandBarChart;