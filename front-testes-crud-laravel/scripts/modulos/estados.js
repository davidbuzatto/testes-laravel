import { ContainerUtizadoError } from "../erros/ContainerUtizadoError.js";
import * as Utils from "../utils.js";

let _baseUrl;

let tbody;
let form;
let txtNome;
let txtSiglaEstado;
let btnSalvar;
let btnExcluir;
let btnCancelar;

let selEstadoCidade;

let objSelecionado;
let dados;

export function iniciar( baseUrl ) {

    _baseUrl = baseUrl;

    Utils.carregar( "divEstados", "estados.html" ).then( () => {
        
        tbody = document.getElementById( "tbodyEstados" );
        form = document.getElementById( "formEstado" );
        txtNome = document.getElementById( "txtNomeEstado" );
        txtSiglaEstado = document.getElementById( "txtSiglaEstado" );
        btnSalvar = document.getElementById( "btnSalvarEstado" );
        btnExcluir = document.getElementById( "btnExcluirEstado" );
        btnCancelar = document.getElementById( "btnCancelarEstado" );

        objSelecionado = null;
        dados = null;

        btnSalvar.addEventListener( "click", salvar );
        btnExcluir.addEventListener( "click", excluir );
        btnCancelar.addEventListener( "click", reset );

        carregar();

    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }   
    });

}

async function carregar() {

    const response = await Utils.customFetchJWT( `${_baseUrl}/estados`, "GET" );

    //console.log( "status: " + response.status );
    //console.log( "completo: " + response );

    const data = await response.json();
    //console.log( "dados: " + data );

    if ( response.ok ) {
        
        tbody.innerHTML = "";

        if ( selEstadoCidade ) {
            selEstadoCidade.innerHTML = "";
        }

        dados = data;

        dados.forEach( ( estado, index ) =>{
            
            let linha = document.createElement( "tr" );

            linha.dataset.indice = index;
            linha.append( Utils.criarTd( estado.id ) );
            linha.append( Utils.criarTd( estado.nome ) );
            linha.append( Utils.criarTd( estado.sigla ) );

            linha.addEventListener( "click", ( event ) => {
                objSelecionado = dados[event.target.parentElement.dataset.indice];
                txtNome.value = objSelecionado.nome;
                txtSiglaEstado.value = objSelecionado.sigla;
            });

            tbody.append( linha );

            if ( selEstadoCidade ) {
                selEstadoCidade.append( Utils.criarOption( estado.id, estado.nome ) );
            }

        });

    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

async function salvar( event ) {

    let metodo;
    let obj = objSelecionado;
    let url = `${_baseUrl}/estados`;

    if ( obj == null ) {
        metodo = "POST";
        obj = {
            nome: txtNome.value,
            sigla: txtSiglaEstado.value
        };
    } else {
        metodo = "PUT";
        obj.nome = txtNome.value;
        obj.sigla = txtSiglaEstado.value;
        url += `/${obj.id}`;
    }

    const response = await Utils.customFetchJWT( url, metodo, obj );

    //console.log( "status: " + response.status );
    //console.log( "completo: " + response );

    const data = await response.json();
    //console.log( "dados: " + data );

    if ( response.ok ) {
        reset();
        carregar();
    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

async function excluir( event ) {

    if ( objSelecionado != null ) {

        const response = await Utils.customFetchJWT( 
            `${_baseUrl}/estados/${objSelecionado.id}`, 
            "DELETE"
        );

        //console.log( "status: " + response.status );
        //console.log( "completo: " + response );

        const data = await response.json();
        //console.log( "dados: " + data );

        if ( response.ok ) {
            reset();
            carregar();
        } else {
            console.log( "erro: " + JSON.stringify( data ) );
        }

    }

}

function reset( event ) {
    objSelecionado = null;
    form.reset();
}

export function setSelEstadoCidade( novoSelect ) {
    selEstadoCidade = novoSelect;
}
