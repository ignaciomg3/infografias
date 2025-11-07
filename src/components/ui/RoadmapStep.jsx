
// --- 6. Componente de UI: Paso de Hoja de Ruta ---
const RoadmapStep = ({ title, subtitle, borderColor }) => (
  <div className="flow-step">
    <div className="p-4 bg-slate-100 border-l-4 rounded-md" style={{ borderColor: borderColor }}>
      <h3 className="font-semibold text-slate-800">{title}</h3>
      <p className="text-sm text-slate-600">{subtitle}</p>
    </div>
  </div>
);