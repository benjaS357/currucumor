// Flores dibujadas en SVG (diseño vectorial, no emojis)

export default function Flower({ type, petal, center }) {
  if (type === 'margarita') {
    const n = 12;
    return (
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        {Array.from({ length: n }).map((_, i) => (
          <ellipse key={i} cx="40" cy="13" rx="5" ry="16" fill={petal}
            transform={`rotate(${(i * 360) / n} 40 40)`} />
        ))}
        <circle cx="40" cy="40" r="11" fill={center} />
      </svg>
    );
  }

  if (type === 'rosa') {
    return (
      <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <ellipse key={`o${i}`} cx="40" cy="23" rx="12" ry="15" fill={petal}
            transform={`rotate(${i * 60} 40 40)`} />
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse key={`i${i}`} cx="40" cy="30" rx="8" ry="11" fill="#ffffff" opacity="0.28"
            transform={`rotate(${i * 72 + 30} 40 40)`} />
        ))}
        <circle cx="40" cy="40" r="7" fill={center} />
      </svg>
    );
  }

  // cerezo (por defecto): 5 pétalos
  return (
    <svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
      {[0, 1, 2, 3, 4].map((i) => (
        <ellipse key={i} cx="40" cy="20" rx="12" ry="18" fill={petal}
          transform={`rotate(${i * 72} 40 40)`} />
      ))}
      <circle cx="40" cy="40" r="9" fill={center} />
    </svg>
  );
}
