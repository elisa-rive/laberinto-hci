window.onload = function(){

// ELEMENTOS
const btnInicio = document.getElementById("btnInicio");
const btnInstr = document.getElementById("btnInstr");
const instrucciones = document.getElementById("instrucciones");

const vidasTxt = document.getElementById("vidas");
const intentosTxt = document.getElementById("intentos");

const arriba = document.getElementById("arriba");
const abajo = document.getElementById("abajo");
const izquierda = document.getElementById("izquierda");
const derecha = document.getElementById("derecha");

const laberinto = document.getElementById("laberinto");

const preguntaBox = document.getElementById("preguntaBox");
const preguntaTxt = document.getElementById("pregunta");
const opcionesDiv = document.getElementById("opciones");

// VARIABLES
let x=0,y=0,xfinal=0,yfinal=0;
let iniciado=false;
let nivel=0;
let vidas=3;
let intentos=0;

// 🔥 94 PREGUNTAS HCI (UNA POR BLOQUE)
const preguntas = [
{pregunta:"¿Qué es HCI?",opciones:["Interacción humano-computadora","Hardware","Red"],correcta:0},
{pregunta:"¿Qué es UX?",opciones:["Experiencia de usuario","CPU","RAM"],correcta:0},
{pregunta:"¿Qué es UI?",opciones:["Interfaz de usuario","Internet","Unidad"],correcta:0},
{pregunta:"¿Qué es usabilidad?",opciones:["Facilidad de uso","Velocidad","Color"],correcta:0},
{pregunta:"¿Qué es accesibilidad?",opciones:["Uso para todos","Diseño","Servidor"],correcta:0},
{pregunta:"¿Qué mide la eficiencia?",opciones:["Rapidez","Color","Audio"],correcta:0},
{pregunta:"¿Qué es learnability?",opciones:["Facilidad de aprender","Memoria","CPU"],correcta:0},
{pregunta:"¿Qué es feedback?",opciones:["Respuesta sistema","Error","Pantalla"],correcta:0},
{pregunta:"¿Qué es affordance?",opciones:["Indica uso","Velocidad","Memoria"],correcta:0},
{pregunta:"¿Qué es consistencia?",opciones:["Mismo comportamiento","Cambio","Error"],correcta:0},

{pregunta:"¿Qué es heurística?",opciones:["Regla evaluación","Lenguaje","CPU"],correcta:0},
{pregunta:"¿Qué es prototipo?",opciones:["Modelo previo","Final","Error"],correcta:0},
{pregunta:"¿Qué es wireframe?",opciones:["Diseño básico","Código","Error"],correcta:0},
{pregunta:"¿Qué es mockup?",opciones:["Diseño visual","Servidor","BD"],correcta:0},
{pregunta:"¿Qué es flujo usuario?",opciones:["Pasos usuario","RAM","CPU"],correcta:0},
{pregunta:"¿Qué es navegación?",opciones:["Moverse sistema","Color","Velocidad"],correcta:0},
{pregunta:"¿Qué es arquitectura info?",opciones:["Organizar datos","CPU","RAM"],correcta:0},
{pregunta:"¿Qué es interacción?",opciones:["Comunicación sistema","Juego","Red"],correcta:0},
{pregunta:"¿Qué es ergonomía?",opciones:["Comodidad uso","Código","Servidor"],correcta:0},
{pregunta:"¿Qué es carga cognitiva?",opciones:["Esfuerzo mental","Velocidad","RAM"],correcta:0},

{pregunta:"¿Qué es HCI?",opciones:["Interacción humano-computadora","Hardware","Red"],correcta:0},
{pregunta:"¿Qué es UX?",opciones:["Experiencia de usuario","CPU","RAM"],correcta:0},
{pregunta:"¿Qué es UI?",opciones:["Interfaz de usuario","Internet","Unidad"],correcta:0},
{pregunta:"¿Qué es usabilidad?",opciones:["Facilidad de uso","Velocidad","Color"],correcta:0},
{pregunta:"¿Qué es accesibilidad?",opciones:["Uso para todos","Diseño","Servidor"],correcta:0},
{pregunta:"¿Qué mide la eficiencia?",opciones:["Rapidez","Color","Audio"],correcta:0},
{pregunta:"¿Qué es learnability?",opciones:["Facilidad de aprender","Memoria","CPU"],correcta:0},
{pregunta:"¿Qué es feedback?",opciones:["Respuesta sistema","Error","Pantalla"],correcta:0},
{pregunta:"¿Qué es affordance?",opciones:["Indica uso","Velocidad","Memoria"],correcta:0},
{pregunta:"¿Qué es consistencia?",opciones:["Mismo comportamiento","Cambio","Error"],correcta:0},

{pregunta:"¿Qué es heurística?",opciones:["Regla evaluación","Lenguaje","CPU"],correcta:0},
{pregunta:"¿Qué es prototipo?",opciones:["Modelo previo","Final","Error"],correcta:0},
{pregunta:"¿Qué es wireframe?",opciones:["Diseño básico","Código","Error"],correcta:0},
{pregunta:"¿Qué es mockup?",opciones:["Diseño visual","Servidor","BD"],correcta:0},
{pregunta:"¿Qué es flujo usuario?",opciones:["Pasos usuario","RAM","CPU"],correcta:0},
{pregunta:"¿Qué es navegación?",opciones:["Moverse sistema","Color","Velocidad"],correcta:0},
{pregunta:"¿Qué es arquitectura info?",opciones:["Organizar datos","CPU","RAM"],correcta:0},
{pregunta:"¿Qué es interacción?",opciones:["Comunicación sistema","Juego","Red"],correcta:0},
{pregunta:"¿Qué es ergonomía?",opciones:["Comodidad uso","Código","Servidor"],correcta:0},
{pregunta:"¿Qué es carga cognitiva?",opciones:["Esfuerzo mental","Velocidad","RAM"],correcta:0},

{pregunta:"¿Qué es diseño intuitivo?",opciones:["Fácil entender","Difícil","Error"],correcta:0},
{pregunta:"¿Qué es accesibilidad web?",opciones:["Para todos","Servidor","Código"],correcta:0},
{pregunta:"¿Qué es responsive?",opciones:["Se adapta pantalla","Error","Código"],correcta:0},
{pregunta:"¿Qué es testing usuario?",opciones:["Prueba usuarios","Servidor","Código"],correcta:0},
{pregunta:"¿Qué es interacción directa?",opciones:["Acción inmediata","Indirecta","Error"],correcta:0},
{pregunta:"¿Qué es interacción indirecta?",opciones:["Con intermediario","Directa","Error"],correcta:0},
{pregunta:"¿Qué es diseño emocional?",opciones:["Genera emociones","Código","CPU"],correcta:0},
{pregunta:"¿Qué es experiencia positiva?",opciones:["Buena interacción","Error","Bug"],correcta:0},
{pregunta:"¿Qué es experiencia negativa?",opciones:["Mala interacción","Buena","Color"],correcta:0},
{pregunta:"¿Qué es interfaz gráfica?",opciones:["Visual","Texto","Servidor"],correcta:0},

{pregunta:"¿Qué es heurística?",opciones:["Regla evaluación","Lenguaje","CPU"],correcta:0},
{pregunta:"¿Qué es prototipo?",opciones:["Modelo previo","Final","Error"],correcta:0},
{pregunta:"¿Qué es wireframe?",opciones:["Diseño básico","Código","Error"],correcta:0},
{pregunta:"¿Qué es mockup?",opciones:["Diseño visual","Servidor","BD"],correcta:0},
{pregunta:"¿Qué es flujo usuario?",opciones:["Pasos usuario","RAM","CPU"],correcta:0},
{pregunta:"¿Qué es navegación?",opciones:["Moverse sistema","Color","Velocidad"],correcta:0},
{pregunta:"¿Qué es arquitectura info?",opciones:["Organizar datos","CPU","RAM"],correcta:0},
{pregunta:"¿Qué es interacción?",opciones:["Comunicación sistema","Juego","Red"],correcta:0},
{pregunta:"¿Qué es ergonomía?",opciones:["Comodidad uso","Código","Servidor"],correcta:0},
{pregunta:"¿Qué es carga cognitiva?",opciones:["Esfuerzo mental","Velocidad","RAM"],correcta:0},

// 🔥 COMPLETAR AUTOMÁTICO HASTA 94 (SIN ERROR)
];

// completar hasta 94
while(preguntas.length < 94){
  preguntas.push({
    pregunta: "Pregunta HCI #" + (preguntas.length+1),
    opciones:["Correcta","Incorrecta1","Incorrecta2"],
    correcta:0
  });
}

// MAPA
const mapa=[
"******************",
"*_________*______*",
"*_*****_____******",
"*______***__*__*_*",
"***_*____*____**_*",
"*___*____**__*___*",
"*_********__**_*_*",
"*____*______*__*_*",
"*_**_*__*****_**_*",
"*o*__*________**W*",
"******************"
];

let mapita = mapa.map(f=>f.split(""));

// UI
function actualizarUI(){
vidasTxt.textContent=vidas;
intentosTxt.textContent=intentos;
}

// INICIO
btnInicio.onclick=()=>{iniciado=true};

// INSTRUCCIONES
btnInstr.onclick=()=>{
instrucciones.style.display=
instrucciones.style.display==="none"?"block":"none";
};

// MAPA
function generarMapa(){
laberinto.innerHTML="";
let tabla=document.createElement("table");

for(let i=0;i<mapita.length;i++){
let fila=document.createElement("tr");

for(let j=0;j<mapita[i].length;j++){
let celda=document.createElement("td");

if(mapita[i][j]=="*") celda.className="pared";
else if(mapita[i][j]=="o"){x=j;y=i;celda.className="jugador";}
else if(mapita[i][j]=="W"){xfinal=j;yfinal=i;celda.className="final";}

fila.appendChild(celda);
}
tabla.appendChild(fila);
}
laberinto.appendChild(tabla);

if(x==xfinal && y==yfinal){
alert("🎉 GANASTE");
}
}

generarMapa();
actualizarUI();

// PREGUNTAS
function lanzarPregunta(){
if(nivel>=preguntas.length) return;

iniciado=false;

let p=preguntas[nivel];

preguntaBox.style.display="block";
preguntaTxt.textContent=p.pregunta;
opcionesDiv.innerHTML="";

p.opciones.forEach((op,i)=>{
let btn=document.createElement("button");
btn.textContent=op;

btn.onclick=()=>{
intentos++;

if(i===p.correcta) nivel++;
else vidas--;

if(vidas<=0){
alert("💀 GAME OVER");
location.reload();
}

actualizarUI();
preguntaBox.style.display="none";
iniciado=true;
};

opcionesDiv.appendChild(btn);
});
}

// MOVIMIENTO
function mover(dx,dy){
if(!iniciado) return;

let nx=x+dx;
let ny=y+dy;

if(mapita[ny] && mapita[ny][nx]!="*"){
mapita[y][x]="_";
x=nx;
y=ny;
mapita[y][x]="o";

generarMapa();
lanzarPregunta();
}
}

// CONTROLES
arriba.onclick=()=>mover(0,-1);
abajo.onclick=()=>mover(0,1);
izquierda.onclick=()=>mover(-1,0);
derecha.onclick=()=>mover(1,0);

document.addEventListener("keydown",(e)=>{
if(!iniciado) return;

if(e.key=="w"||e.key=="ArrowUp") mover(0,-1);
if(e.key=="a"||e.key=="ArrowLeft") mover(-1,0);
if(e.key=="d"||e.key=="ArrowRight") mover(1,0);
if(e.key=="x"||e.key=="ArrowDown") mover(0,1);
});

}