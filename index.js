import Tablaosztaly from "./tablaosztaly.js";
import table from "./table";
let szuloelem=document.querySelector(".tarolo")
const Tabla=[" "," ","O "," "," "," ","X "," "," "]
let lepes=0;
new Table(Tabla,szuloelem)
window.addEventListener("katt",(event)=>{
    console.log(event.detail);
    Tabla[event.detail]="x"
    new Tabla(Tabla,szuloelem)
})