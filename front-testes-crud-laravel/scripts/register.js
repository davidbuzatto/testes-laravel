import * as Utils from "./utils.js";

var txtNome;
var txtEmail;
var txtSenha;
var btnRegistrar;

export function init( baseUrl ) {

    txtNome = document.getElementById( "txtNomeReg" );
    txtEmail = document.getElementById( "txtEmailReg" );
    txtSenha = document.getElementById( "txtSenhaReg" );
    btnRegistrar = document.getElementById( "btnRegistrar" );

    btnRegistrar.addEventListener( "click", async event => {
        
        let obj = {
            name: txtNome.value,
            email: txtEmail.value,
            password: txtSenha.value,
        };

        const response = await Utils.customFetch( `${baseUrl}/register`, "POST", obj );

        //console.log( "status: " + response.status );
        //console.log( "completo: " + response );

        const data = await response.json();
        //console.log( "dados: " + data );

        if ( response.ok ) {
            console.log( "usuário cadastrado com sucesso!" );
            console.log( data.message );
            console.log( data.token );
        } else {
            console.log( "erro: " + JSON.stringify( data ) );
        }

    });

}