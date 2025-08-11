import * as Register from "./register.js";
import * as Login from "./login.js";
import * as Estados from "./estados.js";
import * as Cidades from "./cidades.js";
import * as Clientes from "./clientes.js";

function init( baseUrl ) {
    Register.init( baseUrl );
    Login.init( baseUrl );
    Estados.init( baseUrl );
    Cidades.init( baseUrl );
    Clientes.init( baseUrl );
}

init( "http://127.0.0.1:8000/api" );
