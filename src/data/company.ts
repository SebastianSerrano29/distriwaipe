// Datos de contacto de Distriwaipe. Si cambian, edítelos solo aquí
// (y en index.html, que tiene la ficha para Google).

export const PHONE_DISPLAY = "314 896 1094";
export const PHONE_TEL = "tel:+573148961094";
export const EMAIL = "distriwaipe2003@gmail.com";

const maps = (address: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);

const mapEmbed = (address: string) =>
  "https://maps.google.com/maps?q=" + encodeURIComponent(address) + "&z=16&output=embed";

export const WAREHOUSE = {
  label: "Bodega",
  text: "Calle 34 # 2-67, Barrio Santander, Cali",
  url: maps("Calle 34 # 2-67, Santander, Cali, Valle del Cauca, Colombia"),
  embed: mapEmbed("Calle 34 # 2-67, Santander, Cali, Valle del Cauca, Colombia"),
};

export const OFFICE = {
  label: "Oficina",
  text: "Carrera 4 # 70-69, Barrio Quintas de Salomia, Cali",
  url: maps("Carrera 4 # 70-69, Quintas de Salomia, Cali, Valle del Cauca, Colombia"),
  embed: mapEmbed("Carrera 4 # 70-69, Quintas de Salomia, Cali, Valle del Cauca, Colombia"),
};

export const HOURS = ["Lunes a viernes: 8:00 am – 5:00 pm", "Sábados: 8:00 am – 12:00 m."];

/** Horario por día (0 = domingo): [abre, cierra] en minutos desde medianoche. Debe coincidir con HOURS. */
const SCHEDULE: Record<number, [number, number]> = {
  1: [480, 1020], 2: [480, 1020], 3: [480, 1020], 4: [480, 1020], 5: [480, 1020], 6: [480, 720],
};
const DAY_NAMES = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];

function formatTime(minutes: number) {
  if (minutes === 720) return "12:00 m.";
  const h = Math.floor(minutes / 60);
  return `${h % 12 || 12}:${String(minutes % 60).padStart(2, "0")} ${h < 12 ? "am" : "pm"}`;
}

/** ¿Está abierto ahora, según la hora de Colombia? No tiene en cuenta los festivos. */
export function openStatus(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Bogota", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const minutes = (Number(get("hour")) % 24) * 60 + Number(get("minute"));
  const today = SCHEDULE[day];

  if (today && minutes >= today[0] && minutes < today[1]) {
    return { open: true, text: `Abierto ahora · cierra a las ${formatTime(today[1])}` };
  }
  if (today && minutes < today[0]) {
    return { open: false, text: `Cerrado · abre hoy a las ${formatTime(today[0])}` };
  }
  for (let i = 1; i <= 7; i++) {
    const next = SCHEDULE[(day + i) % 7];
    if (next) {
      const when = i === 1 ? "mañana" : `el ${DAY_NAMES[(day + i) % 7]}`;
      return { open: false, text: `Cerrado · abre ${when} a las ${formatTime(next[0])}` };
    }
  }
  return { open: false, text: "Cerrado" };
}

/** Años cumplidos desde la fundación (26 de octubre de 2003). */
export function yearsInBusiness(today = new Date()) {
  const years = today.getFullYear() - 2003;
  const anniversaryPassed =
    today.getMonth() > 9 || (today.getMonth() === 9 && today.getDate() >= 26);
  return anniversaryPassed ? years : years - 1;
}
