globalThis.vias ??= [
  { id: "canal-este-penalara", nombre: "Canal Este de Peñalara", zona: "Peñalara", dificultad: "PD", desnivel: 350, lat: 40.85, lon: -3.95, descripcion: "Canal sencilla de iniciación" },
  { id: "canal-central-penalara", nombre: "Canal Central de Peñalara", zona: "Peñalara", dificultad: "AD", desnivel: 300, lat: 40.85, lon: -3.95, descripcion: "Canal más estrecha y empinada, con un resalte en la parte alta" },
  { id: "hoyos-pepe-hernando", nombre: "Corredores de los Hoyos de Pepe Hernando", zona: "Peñalara", dificultad: "PD", desnivel: 200, lat: 40.85, lon: -3.95, descripcion: "Corredores cortos, buenos para practicar técnica de piolet" },
  { id: "almanzor-portilla-bermeja", nombre: "Almanzor por la Portilla Bermeja", zona: "Gredos", dificultad: "PD", desnivel: 1200, lat: 40.25, lon: -5.29, descripcion: "Ruta clásica al techo de Gredos, larga y con trepada final" },
  { id: "canal-moreno", nombre: "Canal Moreno", zona: "Gredos", dificultad: "AD", desnivel: 450, lat: 40.25, lon: -5.29, descripcion: "Canal exigente desde la Laguna Grande, con tramos de nieve dura" },
  { id: "cuchillar-navajas", nombre: "Cuchillar de las Navajas", zona: "Gredos", dificultad: "D", desnivel: 500, lat: 40.25, lon: -5.29, descripcion: "Cresta aérea y técnica, solo para gente con experiencia" },
];

export function getVias(){
  return globalThis.vias;
}

export function getVia(id){
  return globalThis.vias.find((via)=> via.id === id);
}

export function crearVia(datos){
  globalThis.vias.push(datos);
  return datos;
}

export function generarId(nombre) {
  return nombre
    .toLowerCase()
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // quita tildes y convierte ñ en n
    .replace(/[^a-z0-9]+/g, "-")                       // lo que no sea letra o número → guion
    .replace(/^-+|-+$/g, "");                          // quita guiones al principio y al final
}