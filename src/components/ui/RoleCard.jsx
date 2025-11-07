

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
export default RoleCard;