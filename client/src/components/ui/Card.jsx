export default function Card({ children, className = '', style = {}, onClick }) {
  return (
    <div
      className={`glass-panel ${className}`.trim()}
      style={{ padding: '20px', ...style }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
