export default function Button({
  children,
  variant = 'primary',
  type = 'button',
  className = '',
  style = {},
  ...props
}) {
  const variantClass = variant === 'ghost' ? 'btn-ghost' : 'btn-primary';
  return (
    <button
      type={type}
      className={`${variantClass} ${className}`.trim()}
      style={style}
      {...props}
    >
      {children}
    </button>
  );
}
