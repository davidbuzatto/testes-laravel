import * as Registro from "./modulos/registro.js";
import * as Login from "./modulos/login.js";
import * as Estados from "./modulos/estados.js";
import * as Cidades from "./modulos/cidades.js";
import * as Clientes from "./modulos/clientes.js";
import * as Utils from "./utils.js";

// flags
const DESENVOLVIMENTO = false;

let _baseUrl;

let btnMenuEstados;
let btnMenuCidades;
let btnMenuClientes;
let btnMenuLogout;

function iniciar( baseUrl ) {

    _baseUrl = baseUrl;

    prepararMenu();
    
    if ( DESENVOLVIMENTO ) {
        Login.iniciar( _baseUrl, true, btnMenuEstados );
    } else {
        Login.iniciar( _baseUrl );
    }

}

function prepararMenu() {

    btnMenuEstados = document.getElementById( "btnMenuEstados" );
    btnMenuCidades = document.getElementById( "btnMenuCidades" );
    btnMenuClientes = document.getElementById( "btnMenuClientes" );

    btnMenuEstados.addEventListener( "click", event => {
        mostrarModulo( "divEstados" );
        Estados.iniciar( _baseUrl );
    });

    btnMenuCidades.addEventListener( "click", event => {
        mostrarModulo( "divCidades" );
        Cidades.iniciar( _baseUrl );
    });

    btnMenuClientes.addEventListener( "click", event => {
        mostrarModulo( "divClientes" );
        Clientes.iniciar( _baseUrl );
    });

}

function mostrarModulo( idModulo ) {
    Utils.esconderMostrar( "divPrincipal", idModulo );
}

iniciar( "http://127.0.0.1:8000/api" );
