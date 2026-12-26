/** Aalsi Kauaa, the lazy crow. The head is its own shape so it can turn. */
export function Crow({ className = "", eye = "#fff", perched = false }: { className?: string; eye?: string; perched?: boolean }) {
  return (
    <svg viewBox="10 14 196 146" className={className} aria-hidden>
      <path d="M84 60C100 40 118 50 126 58C148 66 166 88 178 114L198 147L183 149L165 131C150 136 130 136 116 130C94 122 78 104 76 84C75 74 78 66 84 60Z" />
      {perched ? (
        // toes closed over a wire that runs through y = 152
        <g fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="3.4">
          <path d="M112 128L108 148.500M130 131L129 148.500" />
          <path strokeWidth="2.9" d="M107.5 148.500q-6.500 .5-7 6.500M108 148.500q-1 4 0 8M108.5 148.500q6.500 .5 7 6.500M128.5 148.500q-6.500 .5-7 6.500M129 148.500q-1 4 0 8M129.5 148.500q6.500 .5 7 6.500" />
        </g>
      ) : (
        <path d="M112 128L107 151M107 151l-9 3M107 151l8 4M130 131L128 153M128 153l-9 2M128 153l8 4" fill="none" stroke="currentColor" strokeWidth="3.4" strokeLinecap="round" />
      )}
      <path d="M112 74C132 80 150 98 160 120" fill="none" stroke={eye} strokeOpacity=".16" strokeWidth="2.5" />
      <g data-crow-head style={{ transformOrigin: "96px 60px" }}>
        <path d="M22 57L56 42C62 27 83 21 98 30C111 38 115 51 108 63C101 77 84 83 74 75C66 69 62 63 55 60L22 57Z" />
        <circle cx="75" cy="44.5" r="3.4" fill={eye} />
      </g>
    </svg>
  );
}
