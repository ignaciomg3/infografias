import React, { useEffect, useRef } from 'react';
import { Chart, registerables } from 'chart.js';

Chart.register(...registerables);

// --- 0. Datos estáticos del Reporte ---
const ROLE_DATA = [
  {
    id: 1,
    title: '1. AI/ML Engineer',
    description: 'Construye y despliega sistemas inteligentes. Enseñarás a las máquinas a aprender de datos para hacer predicciones, automatizar tareas y potenciar funciones.',
    techSkills: ['Python (Pandas, NumPy)', 'Modelado Estadístico y Algoritmos', 'Estructuras de Datos y Algoritmos', 'Procesamiento de Lenguaje Natural (NLP)'],
    frameworks: ['TensorFlow', 'PyTorch', 'Scikit-learn'],
    color: '#7209B7',
  },
  {
    id: 2,
    title: '2. Cloud Solutions Architect',
    description: 'Diseña y gestiona la estrategia de cloud computing de una empresa. Serás el creador del plan para infraestructuras escalables y seguras (AWS, Azure o GCP).',
    techSkills: ['Proveedores Cloud (AWS, Azure)', 'Redes y Seguridad', 'Infraestructura como Código (IaC)', 'Contenerización (Kubernetes, Docker)'],
    frameworks: ['Terraform', 'AWS CDK / Azure ARM', 'Kubernetes'],
    color: '#7209B7',
  },
  {
    id: 3,
    title: '3. Cybersecurity Analyst',
    description: 'El guardián digital. Protegerás redes y datos contra ataques, monitoreando amenazas y respondiendo a incidentes de seguridad.',
    techSkills: ['Seguridad de Redes y Protocolos', 'Respuesta a Incidentes', 'Pruebas de Penetración', 'Análisis de Riesgos'],
    frameworks: ['Herramientas SIEM (p. ej., Splunk)', 'NIST Cybersecurity Framework', 'Wireshark, Metasploit'],
    color: '#7209B7',
  },
  {
    id: 4,
    title: '4. Data Engineer',
    description: 'Construye las "carreteras" de datos. Diseñarás y mantendrás los sistemas que recopilan y procesan grandes volúmenes de datos.',
    techSkills: ['SQL Avanzado', 'Python (para scripting/ETL)', 'Data Warehousing (Snowflake, BigQuery)', 'Modelado de Datos'],
    frameworks: ['Apache Spark', 'Apache Airflow (Orquestación)', 'Kafka (Streaming)'],
    color: '#7209B7',
  },
  {
    id: 5,
    title: '5. Full-Stack Developer',
    description: 'El constructor versátil. Trabajarás tanto en el "front-end" (lo que ve el usuario) como en el "back-end" (servidor y base de datos) de una aplicación web.',
    techSkills: ['JavaScript / TypeScript', 'HTML y CSS', 'Bases de Datos (SQL o NoSQL)', 'Diseño de APIs (REST, GraphQL)'],
    frameworks: ['React, Vue, o Svelte (Front-end)', 'Node.js (Express) (Back-end)'],
    color: '#7209B7',
  },
];

const ROADMAP_STEPS = [
  { id: 1, title: 'Identificar Interés', subtitle: 'AI, Cloud, Datos, o Web?', borderColor: '#4CC9F0' },
  { id: 2, title: 'Fundamentos', subtitle: 'Python, SQL, JS, Git', borderColor: '#4895EF' },
  { id: 3, title: 'Especialización', subtitle: 'Frameworks para tu rol', borderColor: '#4361EE' },
  { id: 4, title: 'Portafolio', subtitle: '2-3 proyectos sólidos', borderColor: '#7209B7' },
  { id: 5, title: 'Aplicación', subtitle: 'Mostrar nuevas habilidades', borderColor: '#F72585' },
];

const chartColors = {
  blue: '#4361EE',
  lightBlue: '#4CC9F0',
  pink: '#F72585',
  purple: '#7209B7',
  magenta: '#B5179E',
  text: '#1E293B',
  grid: '#E2E8F0',
};

// --- 1. Componente de Estilos (Simulación de styles.css) ---
const GlobalStyles = () => (
  <style jsx global>{`
    body {
      font-family: 'Inter', sans-serif;
    }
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
      .radar-chart-container {
        height: 450px;
      }
    }
    .flow-step {
      position: relative;
      text-align: center;
    }
    .flow-step:not(:last-child)::after {
      content: '▼';
      position: absolute;
      left: 50%;
      bottom: -1.2rem;
      transform: translateX(-50%);
      font-size: 1.5rem;
      color: #4361ee;
    }
    @media (min-width: 768px) {
      .flow-step:not(:last-child)::after {
        content: '►';
        position: absolute;
        left: auto;
        right: -2rem;
        bottom: auto;
        top: 50%;
        transform: translateY(-50%);
      }
    }
  `}</style>
);

// --- 2. Componente de Ayuda para Labels de Chart.js ---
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

function tooltipTitleCallback(tooltipItems) {
  const item = tooltipItems[0];
  let label = item.chart.data.labels[item.dataIndex];
  if (Array.isArray(label)) {
    return label.join(' ');
  } else {
    return label;
  }
}

// --- 3. Componente Gráfico: Bar Chart ---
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
    </div>
  );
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

// --- 5. Componente de UI: Tarjeta de Rol ---
const RoleCard = ({ title, description, techSkills, frameworks, color }) => (
  <div className="bg-white rounded-lg shadow-lg p-6 md:p-8">
    <h3 className="text-xl font-bold mb-3" style={{ color: color }}>
      {title}
    </h3>
    <p className="mb-4 text-slate-700">{description}</p>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div>
        <h4 className="font-semibold mb-2 text-slate-800">Habilidades Técnicas Clave:</h4>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          {techSkills.map((skill, index) => (
            <li key={index}>{skill}</li>
          ))}
        </ul>
      </div>
      <div>
        <h4 className="font-semibold mb-2 text-slate-800">Frameworks Clave:</h4>
        <ul className="list-disc list-inside text-slate-700 space-y-1">
          {frameworks.map((fw, index) => (
            <li key={index}>{fw}</li>
          ))}
        </ul>
      </div>
    </div>
  </div>
);

// --- 6. Componente de UI: Paso de Hoja de Ruta ---
const RoadmapStep = ({ title, subtitle, borderColor }) => (
  <div className="flow-step">
    <div className="p-4 bg-slate-100 border-l-4 rounded-md" style={{ borderColor: borderColor }}>
      <h3 className="font-semibold text-slate-800">{title}</h3>
      <p className="text-sm text-slate-600">{subtitle}</p>
    </div>
  </div>
);

// --- 7. Componente Principal de la Aplicación ---
export default function App() {
  return (
    <>
      <GlobalStyles />
      <div className="bg-slate-50 font-sans text-slate-800">
        <header className="bg-white shadow-md">
          <nav className="container mx-auto p-6 text-center">
            <h1 className="text-3xl md:text-4xl font-bold" style={{ color: '#3F37C9' }}>
              Navegando el Mercado IT 2025-2026
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mt-2">
              Los 5 Roles Más Demandados para Empezar a Estudiar Ahora
            </p>
          </nav>
        </header>

        <main className="container mx-auto p-4 md:p-6 grid grid-cols-1 gap-8">
          {/* SECCIÓN 1: Demanda General (Gráfico de Barras) */}
          <section className="bg-white rounded-lg shadow-lg p-6 md:p-8 col-span-1">
            <h2 className="text-2xl font-bold mb-4 text-center md:text-left" style={{ color: '#4361EE' }}>
              Panorama General: Los Más Solicitados
            </h2>
            <p className="mb-6 text-slate-700">
              El panorama IT evoluciona rápidamente. Este gráfico muestra la demanda relativa de los cinco roles más buscados, señalando las oportunidades de mayor crecimiento.
            </p>
            <DemandBarChart />
            <p className="mt-6 text-slate-700">
              Los roles de AI/ML y Cloud están en auge, impulsados por la innovación en infraestructura. Ciberseguridad es crítica. Data Engineering es la base de todos los roles de datos, y Full-Stack sigue siendo el núcleo versátil del desarrollo web.
            </p>
          </section>

          {/* SECCIÓN 2: Análisis de Roles (Lista de Cards) */}
          <section className="col-span-1">
            <h2 className="text-2xl font-bold mb-6 p-6 bg-white rounded-lg shadow-lg text-center" style={{ color: '#4361EE' }}>
              Análisis de Roles: Qué Estudiar en 6 Meses
            </h2>
            <div className="space-y-8 max-w-4xl mx-auto">
              {ROLE_DATA.map((role) => (
                <RoleCard
                  key={role.id}
                  title={role.title}
                  description={role.description}
                  techSkills={role.techSkills}
                  frameworks={role.frameworks}
                  color={role.color}
                />
              ))}
            </div>
          </section>

          {/* SECCIÓN 3: Comparativa de Habilidades (Gráfico Radar) */}
          <section className="bg-white rounded-lg shadow-lg p-6 md:p-8 col-span-1">
            <h2 className="text-2xl font-bold mb-4 text-center md:text-left" style={{ color: '#4361EE' }}>
              Constelaciones de Habilidades: Un Vistazo Comparativo
            </h2>
            <p className="mb-6 text-slate-700">
              Diferentes roles exigen distintas "formas" de habilidades. Este gráfico radar compara el enfoque de competencia para tres roles clave en dominios esenciales. Te ayudará a ver cómo se alinean tus intereses.
            </p>
            <SkillRadarChart />
            <p className="mt-6 text-slate-700">
              Observa el fuerte enfoque en "Programación" y "Análisis de Datos" para los Ingenieros de AI, la dominancia de "Infraestructura Cloud" y "DevOps" para los Arquitectos Cloud, y el perfil equilibrado de un Desarrollador Full-Stack.
            </p>
          </section>

          {/* SECCIÓN 4: Hoja de Ruta (Pasos) */}
          <section className="bg-white rounded-lg shadow-lg p-6 md:p-8 col-span-1">
            <h2 className="text-2xl font-bold mb-4 text-center md:text-left" style={{ color: '#4361EE' }}>
              Tu Plan de Estudio de 6 Meses: Una Hoja de Ruta
            </h2>
            <p className="mb-10 text-slate-700">
              Llegar de cero a contratable en 6 meses es ambicioso, pero posible. Este esquema te da un enfoque estructurado. La constancia es más importante que la intensidad.
            </p>
            <div className="flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0 md:space-x-4">
              {ROADMAP_STEPS.map((step) => (
                <RoadmapStep
                  key={step.id}
                  title={step.title}
                  subtitle={step.subtitle}
                  borderColor={step.borderColor}
                />
              ))}
            </div>
            <p className="mt-10 text-slate-700">
              El paso más crítico es la creación de un portafolio. El conocimiento teórico es bueno, pero los proyectos prácticos y demostrables son lo que asegura un puesto. ¡Comienza a construir desde el primer día!
            </p>
          </section>
        </main>

        <footer className="text-center p-8 mt-8 text-slate-500 text-sm bg-white shadow-inner">
          <p>&copy; 2025 Análisis de Mercado IT. Información impulsada por el análisis de datos.</p>
        </footer>
      </div>
    </>
  );
}