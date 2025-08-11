import * as Utils from "./utils.js";

var _baseUrl;

var tbody;
var form;
var txtNome;
var selEstado;
var btnSalvar;
var btnExcluir;
var btnCancelar;

var selCidadeCliente;

var objSelecionado;
var dados;

export function init( baseUrl ) {

    _baseUrl = baseUrl;

    tbody = document.getElementById( "tbodyCidades" );
    form = document.getElementById( "formCidade" );
    txtNome = document.getElementById( "txtNomeCidade" );
    selEstado = document.getElementById( "selEstadoCidade" );
    btnSalvar = document.getElementById( "btnSalvarCidade" );
    btnExcluir = document.getElementById( "btnExcluirCidade" );
    btnCancelar = document.getElementById( "btnCancelarCidade" );

    selCidadeCliente = document.getElementById( "selCidadeCliente" );

    objSelecionado = null;
    dados = null;

    btnSalvar.addEventListener( "click", salvar );
    btnExcluir.addEventListener( "click", excluir );
    btnCancelar.addEventListener( "click", reset );

    carregar();

}

async function carregar() {

    const response = await Utils.customFetchJWT( `${_baseUrl}/cidades`, "GET" );

    //console.log( "status: " + response.status );
    //console.log( "completo: " + response );

    const data = await response.json();
    //console.log( "dados: " + data );

    if ( response.ok ) {
        
        tbody.innerHTML = "";
        selCidadeCliente.innerHTML = "";

        dados = data;

        dados.forEach( ( cidade, index ) =>{
            
            let linha = document.createElement( "tr" );

            linha.dataset.indice = index;
            linha.append( Utils.criarTd( cidade.id ) );
            linha.append( Utils.criarTd( cidade.nome ) );
            linha.append( Utils.criarTd( cidade.estado.nome ) );

            linha.addEventListener( "click", ( event ) => {
                objSelecionado = dados[event.target.parentElement.dataset.indice];
                txtNome.value = objSelecionado.nome;
                selEstado.value = objSelecionado.estado.id;
            });

            tbody.append( linha );

            selCidadeCliente.append( Utils.criarOption( cidade.id, cidade.nome ) );

        });

    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

async function salvar( event ) {

    let metodo;
    let obj = objSelecionado;
    let url = `${_baseUrl}/cidades`;

    if ( obj == null ) {
        metodo = "POST";
        obj = {
            nome: txtNome.value,
            estado_id: selEstado.value,
        };
    } else {
        metodo = "PUT";
        obj.nome = txtNome.value;
        obj.estado_id = selEstado.value;
        url += `/${obj.id}`;
    }

    const response = await Utils.customFetchJWT( url, metodo, obj );

    //console.log( "status: " + response.status );
    //console.log( "completo: " + response );

    const data = await response.json();
    //console.log( "dados: " + data );

    if ( response.ok ) {
        reset()
        carregar();
    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}

async function excluir( event ) {

    if ( objSelecionado != null ) {

        const response = await Utils.customFetchJWT( 
            `${_baseUrl}/cidades/${objSelecionado.id}`,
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
