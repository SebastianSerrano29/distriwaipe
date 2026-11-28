// Datos de contacto de Distriwaipe. Si cambian, edítelos solo aquí
// (y en index.html, que tiene la ficha para Google).

export const PHONE_DISPLAY = "314 896 1094";
export const PHONE_TEL = "tel:+573148961094";
export const EMAIL = "distriwaipe2003@gmail.com";

const maps = (address: string) =>
  "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address);

export const WAREHOUSE = {
  label: "Bodega",
  text: "Calle 34 # 2-67, Barrio Santander, Cali",
  url: maps("Calle 34 # 2-67, Santander, Cali, Valle del Cauca, Colombia"),
};

export const OFFICE = {
  label: "Oficina",
  text: "Carrera 4 # 70-69, Barrio Quintas de Salomia, Cali",
  url: maps("Carrera 4 # 70-69, Quintas de Salomia, Cali, Valle del Cauca, Colombia"),
};

export const HOURS = ["Lunes a viernes: 8:00 am – 5:00 pm", "Sábados: 8:00 am – 12:00 m."];

/** Años cumplidos desde la fundación (26 de octubre de 2003). */
export function yearsInBusiness(today = new Date()) {
  const years = today.getFullYear() - 2003;
  const anniversaryPassed =
    today.getMonth() > 9 || (today.getMonth() === 9 && today.getDate() >= 26);
  return anniversaryPassed ? years : years - 1;
}
