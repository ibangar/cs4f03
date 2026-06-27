export default function FinalistBar({ finalists }) {
  const [f1, f2] = finalists;
  return (
    <div className="finalist-bar">
      <span className="finalist-bar__label">Finalists</span>
      <span className="finalist-bar__slot">{f1 ? `${f1.flag} ${f1.name}` : 'TBD'}</span>
      <span className="finalist-bar__vs">vs</span>
      <span className="finalist-bar__slot">{f2 ? `${f2.flag} ${f2.name}` : 'TBD'}</span>
    </div>
  );
}
