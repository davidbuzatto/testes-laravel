import * as Registro from "./registro.js";
import * as Utils from "../utils.js";

let _baseUrl;

let txtEmail;
let txtSenha;
let btnEntrar;
let btnRegistrar;

let btnMenuLogout;

export function iniciar( baseUrl, executarLogin = false, itemClicarLogin = null ) {

    _baseUrl = baseUrl;

    Utils.carregar( "divLogin", "login.html" ).then( () => {
        
        txtEmail = document.getElementById( "txtEmailLog" );
        txtSenha = document.getElementById( "txtSenhaLog" );
        btnEntrar = document.getElementById( "btnEntrar" );
        btnRegistrar = document.getElementById( "btnRegistrarLogin" );

        btnMenuLogout = document.getElementById( "btnMenuLogout" );

        btnEntrar.addEventListener( "click", async event => {
            
            let obj = {
                email: txtEmail.value,
                password: txtSenha.value,
            };

            const response = await Utils.customFetch( `${_baseUrl}/login`, "POST", obj );

            //console.log( "status: " + response.status );
            //console.log( "completo: " + response );

            const data = await response.json();
            //console.log( "dados: " + data );

            if ( response.ok ) {
                console.log( data.message );
                console.log( data.token );
                localStorage.setItem( "token", data.token );
                Utils.esconderMostrar( "divPrincipal", "divHome" );
                Utils.mostrar( "divMenu" );
                if ( itemClicarLogin ) {
                    itemClicarLogin.click();
                }
            } else {
                console.log( "erro: " + JSON.stringify( data ) );
            }

        });

        btnRegistrar.addEventListener( "click", event => {
            Utils.esconderMostrar( "divPrincipal", "divRegistro" );
            Registro.iniciar( _baseUrl );
        });

        btnMenuLogout.addEventListener( "click", event => {
            executarLogout();
        });

        if ( executarLogin ) {
            btnEntrar.click();
        }

    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }   
    });

}

async function executarLogout() {
    
    const response = await Utils.customFetchJWT( `${_baseUrl}/logout`, "POST" );
    const data = await response.json();

    if ( response.ok ) {
        console.log( data.message );
        localStorage.removeItem( "token" );
        Utils.esconder( "divMenu" );
        Utils.esconderMostrar( "divPrincipal", "divLogin" );
        limparDivsModulos();
    } else { 
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

function limparDivsModulos() {
    document.querySelectorAll( ".conteudo" ).forEach( div => {
        div.innerHTML = "";
        delete div.dataset.usado;
    });
}
