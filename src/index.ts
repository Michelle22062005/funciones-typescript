import type{Desarrollador, Bug, PullRequest, Proyecto, ResumenDev} from "./type";

const dev1: Desarrollador = {
  id: 1,
  nombre: "Valentina Torres",
  rol: "fullstack",
  nivel: "senior",
  stack: ["TypeScript", "React", "Node.js", "PostgreSQL"],
  disponible: true,
  email: "v.torres@devteam.co"
};

const dev2: Desarrollador = {
  id: 2,
  nombre: "Sebastián Molina",
  rol: "backend",
  nivel: "mid",
  stack: ["Node.js", "Express", "MongoDB", "Docker"],
  disponible: false,
  email: "s.molina@devteam.co"
};

const dev3: Desarrollador = {
  id: 3,
  nombre: "Camila Ríos",
  rol: "frontend",
  nivel: "junior",
  stack: ["TypeScript", "React", "CSS"],
  disponible: true,
  email: "c.rios@devteam.co"
};

const dev4: Desarrollador = {
  id: 4,
  nombre: "Andrés Peña",
  rol: "QA",
  nivel: "lead",
  stack: ["Cypress", "Jest", "Postman", "TypeScript"],
  disponible: true,
  email: "a.pena@devteam.co"
};

const equipo: Desarrollador[] = [dev1, dev2, dev3, dev4];

const bug1: Bug = {
  id: 101,
  titulo: "Login falla en Safari móvil",
  descripcion: "El botón de login no responde en Safari versión 16 en iOS",
  prioridad: "crítica",
  estado: "abierto",
  idAsignado: 1,
  fechaReporte: [12, 3, 2025],
  reproducible: true,
  ambiente: "producción"
};

const bug2: Bug = {
  id: 102,
  titulo: "Tabla de usuarios no pagina correctamente",
  descripcion: "Al pasar de la página 3 en adelante los datos se repiten",
  prioridad: "alta",
  estado: "en revisión",
  idAsignado: 3,
  fechaReporte: [18, 3, 2025],
  reproducible: true,
  ambiente: "staging"
};

const bug3: Bug = {
  id: 103,
  titulo: "Timeout en endpoint /api/reportes",
  descripcion: "El endpoint demora más de 30 segundos con más de 500 registros",
  prioridad: "alta",
  estado: "abierto",
  idAsignado: 2,
  fechaReporte: [20, 3, 2025],
  reproducible: false,
  ambiente: "producción"
};

const bug4: Bug = {
  id: 104,
  titulo: "Typo en mensaje de confirmación",
  descripcion: "Dice 'guardardo' en vez de 'guardado'",
  prioridad: "baja",
  estado: "resuelto",
  idAsignado: 3,
  fechaReporte: [22, 3, 2025],
  reproducible: true,
  ambiente: "desarrollo"
};

const bug5: Bug = {
  id: 105,
  titulo: "Memory leak en dashboard de métricas",
  descripcion: "El componente no libera suscripciones al desmontar",
  prioridad: "crítica",
  estado: "abierto",
  idAsignado: 1,
  fechaReporte: [25, 3, 2025],
  reproducible: true,
  ambiente: "producción"
};

const pr1: PullRequest = {
  id: 201,
  titulo: "feat: autenticación con Google OAuth",
  rama: "feature/google-oauth",
  estado: "abierto",
  idAutor: 1,
  lineasAgregadas: 320,
  lineasEliminadas: 45,
  archivosModificados: 8,
  revisores: [2, 4]
};

const pr2: PullRequest = {
  id: 202,
  titulo: "fix: corregir paginación en tabla de usuarios",
  rama: "fix/paginacion-usuarios",
  estado: "aprobado",
  idAutor: 3,
  lineasAgregadas: 28,
  lineasEliminadas: 15,
  archivosModificados: 2,
  revisores: [1]
};

const pr3: PullRequest = {
  id: 203,
  titulo: "refactor: optimizar queries de reportes",
  rama: "refactor/queries-reportes",
  estado: "borrador",
  idAutor: 2,
  lineasAgregadas: 180,
  lineasEliminadas: 210,
  archivosModificados: 5,
  revisores: []
};

const pr4: PullRequest = {
  id: 204,
  titulo: "chore: actualizar dependencias Q1 2025",
  rama: "chore/deps-q1",
  estado: "rechazado",
  idAutor: 4,
  lineasAgregadas: 12,
  lineasEliminadas: 12,
  archivosModificados: 1,
  revisores: [1, 2]
};

const proyecto: Proyecto = {
  id: 1,
  nombre: "DevTrack Platform",
  repositorio: "https://github.com/devteam/devtrack",
  stack: ["TypeScript", "React", "Node.js", "PostgreSQL", "Docker"],
  bugs: [bug1, bug2, bug3, bug4, bug5],
  pullRequests: [pr1, pr2, pr3, pr4]
};

// Bloque 1 — Funciones de utilidad
// 1.1
function date (date:string): [number, number, number] {
    const [dia, mes, año] = date.split("/").map(Number);
    return [dia, mes, año];
}

console.log(date("30/3/2026")); // Output: [30, 3, 2026]

//1.2

//Recibe un Desarrollador y retorna un string con su presentación:
//Nivel en mayúsculas
//Nombre
//Rol
//Estado de disponibilidad

function presentacion (nivel: string, nombre:string, rol:string, estadoDisponible:boolean):string{
    return (nivel.toUpperCase() + " " + nombre + " es " + rol + " y está " + (estadoDisponible ? "disponible" : "no disponible"));
}
console.log(presentacion(dev1.nivel, dev1.nombre, dev1.rol, dev1.disponible));

//1.3
//Recibe un Bug y retorna true si:
//Prioridad es alta o crítica
//Estado no es resuelto ni cerrado
//Ambiente es staging o producción

function esBugCritico (prioridad:string, estado:string, ambiente:string):boolean{
    return ((prioridad === "alta" || prioridad === "critica") && (estado !== "resuelto" && estado !== "cerrado") && (ambiente === "staging" || ambiente === "producción"));
}
console.log(esBugCritico(bug3.prioridad, bug3.estado, bug3.ambiente))

//1.4
//Recibe un PullRequest y clasifica su tamaño:
//Pequeño
//Mediano
//Grande

function clasificarPR (lineasAgregadas:number, lineasEliminadas:number, archivosModificados:number):string{
    return (lineasAgregadas + lineasEliminadas < 50 && archivosModificados < 3) ? "Pequeño" : (lineasAgregadas + lineasEliminadas < 200 && archivosModificados < 10) ? "Mediano" :(lineasAgregadas + lineasEliminadas < 300 && archivosModificados < 15) ? "Grande" : "Muy Grande";
}
console.log(clasificarPR(pr2.lineasAgregadas, pr2.lineasEliminadas, pr2.archivosModificados));

//Bloque 2 — Búsqueda y filtrado
//Usar: arrow functions con llaves {}
//2.1
//Filtrar desarrolladores disponibles.
const devDisponibles = function (disponible:boolean):Desarrollador[]{
    return equipo.filter(dev => dev.disponible === disponible);
}
console.log(devDisponibles(true));

//2.2
//Filtrar bugs por estado.
const bugEstado = function (estado:string):Bug[]{
    return proyecto.bugs.filter(bug => bug.estado === estado);
}
console.log(bugEstado("abierto"));

//2.3
//Obtener bugs asignados a un desarrollador por id.
console.log("===========================")
console.log("Bugs asignados por Dev:")
console.log("===========================")
const bugAsigDev = function (asignado:number):Bug[]{
  return proyecto.bugs.filter(bug => bug.idAsignado === asignado);  
}
console.log(bugAsigDev(2));

//2.4
//Obtener pull requests sin revisores.
console.log("===========================")
console.log("Pull Requests sin revisores:")
console.log("===========================")
const prSinRevisore = function (revisores:number):PullRequest[]{
    return proyecto.pullRequests.filter(pr => pr.revisores.length === 0);
}
console.log(prSinRevisore(0));

//2.5
//Buscar desarrolladores por tecnología en su stack.
console.log("===========================")
console.log("Desarrolladores por tecnología:")
console.log("===========================")
const devTecno=function(tecnologia:string):Desarrollador[]{
    return equipo.filter(stack => stack.stack.includes(tecnologia));
}
console.log(devTecno("TypeScript"));

//Bloque 3 — Arrow functions de una línea
//Sin llaves y sin return
//3.1
//Retornar true si el desarrollador es senior o lead.
 const dev = (nivel:string):boolean => nivel === "senior" || nivel === "lead" ? true : false;
    console.log(dev(dev1.nivel));

//3.2
//Retornar título en mayúsculas si el bug es crítico, si no normal.
const tituloBug = (prioridad:string, titulo:string):string => prioridad === "critica" ? titulo.toUpperCase() : titulo;
console.log(tituloBug(bug3.prioridad, bug3.titulo));

//3.3
//Retornar true si el PR está aprobado y tiene revisores.
const PRar = (estado:string, revisores:string):boolean => estado === "aprobado" && revisores.length > 0 ? true : false;
console.log(PRar(pr2.estado, pr2.revisores.toString()));

//3.4
//Retornar el nombre de un desarrollador por id o un mensaje si no existe.
const devNombre = (id:number):string => {
    const dev = equipo.find(d => d.id === id);
    return dev ? dev.nombre : "Desarrollador no encontrado";
};
console.log(devNombre(1));

//Bloque 4 — Construcción y cálculo
//Libre (justificar elección)
//4.1
//Construir un ResumenDev con:
//Datos básicos
//Cantidad de bugs asignados
//Bugs resueltos
//PRs abiertos
//Disponibilidad
const resumenDev = (cantidadBug:number, bugsResueltos:number, prsAbiertos:number, disponible:boolean):ResumenDev => {
return {
    bugsAsignados: cantidadBug,
    bugsResueltos: bugsResueltos,
    prsAbiertos: prsAbiertos,
    disponible: disponible}
};
console.log(resumenDev(bugAsigDev(1).length, bugAsigDev(1).filter(bug => bug.estado === "resuelto").length, proyecto.pullRequests.filter(pr => pr.idAutor === 1 && pr.estado === "abierto").length, dev1.disponible));

//4.2
//Contar bugs por estado:
//abiertos
//enRevision
//resueltos
//cerrados
const bugEstad = function(estado:string):Bug[] {
  return proyecto.bugs.filter(bug => bug.estado === estado);
}
console.log(bugEstad("resuelto").length)

//4.3
//Obtener todas las tecnologías del equipo sin repetir.
const tecnologiasUnicas = function():string[] {
    const todasTecnologias = equipo.flatMap(dev => dev.stack);
    return [...new Set(todasTecnologias)];
}
console.log(tecnologiasUnicas());

//4.4
//Imprimir un reporte del proyecto en consola con:
//Información general
//Lista de bugs
//Lista de pull requests
const reporteProyecto =function(nombre:string, repositorio:string, stack:string[], bugs:Bug[], pullRequests:PullRequest[]
):void{
  console.log("=== INFORMACIÓN GENERAL ===");
  console.log("Nombre:", nombre);
  console.log("Repositorio:", repositorio);
  console.log("Stack:", stack);

  console.log("\n=== BUGS ===");
  bugs.forEach(bug => {
    console.log(bug);
  });
  console.log("\n=== PULL REQUESTS ===");
  pullRequests.forEach(pr => {
    console.log(pr);
  });
};
reporteProyecto(proyecto.nombre, proyecto.repositorio, proyecto.stack, proyecto.bugs, proyecto.pullRequests);

// Debe reutilizar funciones ya creadas.
// Bloque 5 — Auditoría
// 5.1
// Generar alertas sobre bugs:
// Bugs críticos abiertos en producción
// Bugs no reproducibles abiertos
// Desarrolladores con muchos bugs abiertos
// Bugs en revisión con dev no disponible

const alertas =function(mensaje:string):void {
  const bugsCriticos = proyecto.bugs.filter(bug => bug.prioridad === "crítica" && bug.estado === "abierto");
  console.log(mensaje, bugsCriticos.length);
  const bugsNoReproducibles = proyecto.bugs.filter(bug => !bug.reproducible && bug.estado === "abierto");
  console.log("Bugs no reproducibles abiertos: ", bugsNoReproducibles.length);
  const devsConMuchosBugs = equipo.filter(dev => proyecto.bugs.filter(bug => bug.idAsignado === dev.id && bug.estado === "abierto").length > 2);
  console.log("Desarrolladores con muchos bugs abiertos: ", devsConMuchosBugs.map(dev => dev.nombre));
  const bugsEnRevisionDevNoDisponible = proyecto.bugs.filter(bug => bug.estado === "en revisión" && !equipo.find(dev => dev.id === bug.idAsignado)?.disponible);
  console.log("Bugs en revisión con dev no disponible: ", bugsEnRevisionDevNoDisponible.length);
}
console.log(alertas("Bugs críticos abiertos en producción: "));

// 5.2
// Generar alertas sobre pull requests:
// PRs abiertos sin revisores
// PRs aprobados muy grandes
// PRs cuyo autor no está disponible
console.log("======================")
console.log("Alertas sobre pull requests:")
const alertaPR= function(mensaje:string):void{
  const PRsCriticos= proyecto.pullRequests.filter(pr => pr.estado === "abierto" && pr.revisores.length === 0);
  console.log(mensaje, PRsCriticos)
  const PRsAprovados=proyecto.pullRequests.filter(pr => pr.estado === "aprobado" && pr.lineasAgregadas > 100)
  console.log("PRs aprobados muy grandes: ", PRsAprovados)
  const autorNoDisponible= proyecto.pullRequests.filter(pr => !equipo.find(dev => dev.id === pr.idAutor)?.disponible);
  console.log("PRs cuyo autor no está disponible: ", autorNoDisponible)
  //  const bugsCriticos = proyecto.bugs.filter(bug => bug.prioridad === "crítica" && bug.estado === "abierto");
  // console.log(mensaje, bugsCriticos.length);
}
console.log(alertaPR("PullRrquests críticos abiertos sin revisores: "));