// Separador en forma de onda entre dos secciones, con dos líneas naranjas como las del logo.
// `top` es el color de la sección de arriba y `bottom` el de la sección de abajo.
export default function WaveDivider({ top, bottom }: { top: string; bottom: string }) {
  return (
    <div aria-hidden="true" className="relative h-12 md:h-20 -my-px" style={{ backgroundColor: top }}>
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full block">
        <path
          d="M0,50 C240,20 480,70 720,40 C960,10 1200,80 1440,40 V101 H0 Z"
          style={{ fill: bottom }}
        />
        <path
          d="M0,64 C240,34 480,84 720,54 C960,24 1200,94 1440,54"
          fill="none"
          stroke="#e85d04"
          strokeWidth="5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d="M0,77 C240,47 480,97 720,67 C960,37 1200,104 1440,67"
          fill="none"
          stroke="#ff8c2a"
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
