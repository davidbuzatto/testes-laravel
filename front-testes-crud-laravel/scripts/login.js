import * as Utils from "./utils.js";

var txtEmail;
var txtSenha;
var btnEntrar;

export function init( baseUrl ) {

    txtEmail = document.getElementById( "txtEmailLog" );
    txtSenha = document.getElementById( "txtSenhaLog" );
    btnEntrar = document.getElementById( "btnEntrar" );

    btnEntrar.addEventListener( "click", async event => {
        
        let obj = {
            email: txtEmail.value,
            password: txtSenha.value,
        };

        const response = await Utils.customFetch( `${baseUrl}/login`, "POST", obj );

        //console.log( "status: " + response.status );
        //console.log( "completo: " + response );

        const data = await response.json();
        //console.log( "dados: " + data );

        if ( response.ok ) {
            console.log( "usuário logado com sucesso!" );
            console.log( data.message );
            console.log( data.token );
            localStorage.setItem( "token", data.token );
        } else {
            console.log( "erro: " + JSON.stringify( data ) );
        }

    });

}
