export function ExperienceEntry({ company, role, dates, description, details }) {
  return (
    <li className="experience-entry">
      <img className="experience-logo" src={company.logo} alt="" width="52" height="52" loading="lazy" />
      <div>
        <h3>{company.name}, {role} <span>{dates}</span></h3>
        <p>{description}</p>
        {details && <p><em>{details}</em></p>}
      </div>
    </li>
  );
}
