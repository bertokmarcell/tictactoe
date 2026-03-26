import { adatok } from "./adatok.js";

export default class elem{
    #adat="";
    #i=0;
    #szuloelem
    constructor(adat={index},i,szuloelem){
        this.#adat=adat;
        this.#i=i;
        this.#szuloelem=szuloelem;
    }

}


/*adat(x,o,ures) index szülöelem
megjelenit konstruktor kattintas esemeny sajatesemenykezelo-id-t adjuk vissza
*/