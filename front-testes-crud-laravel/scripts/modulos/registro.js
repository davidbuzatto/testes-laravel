import * as Utils from "../utils.js";

let txtNome;
let txtEmail;
let txtSenha;
let btnRegistrar;
let btnCancelar;

export function iniciar( baseUrl ) {

    Utils.carregar( "divRegistro", "registro.html" ).then( () => {

        txtNome = document.getElementById( "txtNomeReg" );
        txtEmail = document.getElementById( "txtEmailReg" );
        txtSenha = document.getElementById( "txtSenhaReg" );
        btnRegistrar = document.getElementById( "btnRegistrar" );
        btnCancelar = document.getElementById( "btnCancelarRegistrar" );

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
                const mensagem = "usuário cadastrado com sucesso!";
                console.log( mensagem );
                console.log( data.message );
                console.log( data.token );
                alert( mensagem );
                Utils.esconderMostrar( "divPrincipal", "divLogin" );
            } else {
                const mensagem = "erro: " + JSON.stringify( data );
                console.log( mensagem );
                alert( mensagem );
            }

        });

        btnCancelar.addEventListener( "click", event => {
            Utils.esconderMostrar( "divPrincipal", "divLogin" );
        });

    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }   
    });

}