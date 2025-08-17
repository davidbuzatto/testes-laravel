import { ContainerUtizadoError } from "../erros/ContainerUtizadoError.js";

import * as Cidades from "./cidades.js";
import * as Utils from "../utils.js";

let _baseUrl;

let tbody;
let form;
let txtNome;
let txtSobrenome;
let txtDataNasc;
let txtRua;
let txtNumero;
let txtBairro;
let txtCep;
let selCidade;
let btnSalvar;
let btnExcluir;
let btnCancelar;

let objSelecionado;
let dados;

export function iniciar( baseUrl ) {

    _baseUrl = baseUrl;

    Utils.carregar( "divClientes", "clientes.html" ).then( () => {
        
        tbody = document.getElementById( "tbodyClientes" );
        form = document.getElementById( "formCliente" );
        txtNome = document.getElementById( "txtNomeCliente" );
        txtSobrenome = document.getElementById( "txtSobrenomeCliente" );
        txtDataNasc = document.getElementById( "txtDataNascCliente" );
        txtRua = document.getElementById( "txtRuaCliente" );
        txtNumero = document.getElementById( "txtNumeroCliente" );
        txtBairro = document.getElementById( "txtBairroCliente" );
        txtCep = document.getElementById( "txtCepCliente" );
        selCidade = document.getElementById( "selCidadeCliente" );
        
        Cidades.setSelCidadeCliente( selCidade );

        btnSalvar = document.getElementById( "btnSalvarCliente" );
        btnExcluir = document.getElementById( "btnExcluirCliente" );
        btnCancelar = document.getElementById( "btnCancelarCliente" );

        objSelecionado = null;
        dados = null;

        btnSalvar.addEventListener( "click", salvar );
        btnExcluir.addEventListener( "click", excluir );
        btnCancelar.addEventListener( "click", reset );

        carregar();
        Utils.carregarSelect( `${_baseUrl}/cidades`, selCidade, { id: "id", label: "nome"} );

    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }   
    });

}

async function carregar() {

    const response = await Utils.customFetchJWT( `${_baseUrl}/clientes` );

    //console.log( "status: " + response.status );
    //console.log( "completo: " + response );

    const data = await response.json();
    //console.log( "dados: " + data );

    if ( response.ok ) {
        
        tbody.innerHTML = "";

        dados = data;

        dados.forEach( ( cliente, index ) =>{
            
            let linha = document.createElement( "tr" );

            linha.dataset.indice = index;
            linha.append( Utils.criarTd( cliente.id ) );
            linha.append( Utils.criarTd( cliente.nome ) );
            linha.append( Utils.criarTd( cliente.sobrenome ) );

            linha.addEventListener( "click", ( event ) => {
                objSelecionado = dados[event.target.parentElement.dataset.indice];
                txtNome.value = objSelecionado.nome;
                txtSobrenome.value = objSelecionado.sobrenome;
                txtDataNasc.value = objSelecionado.data_nascimento.substring( 0, 10 );
                txtRua.value = objSelecionado.rua;
                txtNumero.value = objSelecionado.numero;
                txtBairro.value = objSelecionado.bairro;
                txtCep.value = objSelecionado.cep;
                selCidade.value = objSelecionado.cidade.id;
            });

            tbody.append( linha );

        });

    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

async function salvar( event ) {

    let metodo;
    let obj = objSelecionado;
    let url = `${_baseUrl}/clientes`;

    if ( obj == null ) {
        metodo = "POST";
        obj = {
            nome: txtNome.value,
            sobrenome: txtSobrenome.value,
            data_nascimento: txtDataNasc.value,
            rua: txtRua.value,
            numero: txtNumero.value,
            bairro: txtBairro.value,
            cep: txtCep.value,
            cidade_id: selCidade.value,
        };
    } else {
        metodo = "PUT";
        obj.nome = txtNome.value;
        obj.sobrenome = txtSobrenome.value;
        obj.data_nascimento = txtDataNasc.value;
        obj.rua = txtRua.value;
        obj.numero = txtNumero.value;
        obj.bairro = txtBairro.value;
        obj.cep = txtCep.value;
        obj.cidade_id = selCidade.value;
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
            `${_baseUrl}/clientes/${objSelecionado.id}`,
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
