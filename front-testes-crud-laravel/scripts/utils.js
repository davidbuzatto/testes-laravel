import { ContainerUtizadoError } from "./erros/ContainerUtizadoError.js";

export async function customFetchJWT( url, metodo, dados = null, propToken = "token" ) {

    let headers = {
        "Accept": "application/json",
        "Content-Type": "application/json"
    };

    if ( propToken ) {
        headers[ "Authorization" ] = "Bearer " + localStorage.getItem( propToken );
    }

    if ( dados ) {
        return await fetch( url, {
            method: metodo,
            headers: headers,
            body: JSON.stringify( dados )
        });
    } else {
        return await fetch( url, {
            method: metodo,
            headers: headers
        });
    }

}

export async function customFetch( url, metodo, dados = null ) {
    return customFetchJWT( url, metodo, dados, null );
}

export function criarTd( dados ) {
    let td = document.createElement( "td" );
    td.innerHTML = dados;
    return td;
}

export function criarOption( valor, label ) {
    let opt = document.createElement( "option" );
    opt.value = valor;
    opt.innerHTML = label;
    return opt;
}

export async function carregar( idContainer, url, replaceObj = null ) {    

    const node = document.getElementById( idContainer );

    if ( !node ) {
        throw new Error( `O nó de id=${idContainer} não existe!` );
    }

    // previne carregamento sucessivo em um container que já foi usado.
    if ( !node.dataset.usado ) {

        return await fetch( url ).then( response => { 
            if ( response.ok ) {
                return response.text();
            } else {
                throw new Error( `Erro ao carregar recurso ${url}` );
            }
        }).then( html => {
            if ( replaceObj ) {
                for ( const property in replaceObj ) {
                    html = html.replaceAll( `{{${property}}}`, replaceObj[property] );
                }
            }
            node.dataset.usado = true;
            node.innerHTML = html;
        }).catch( error => {
            throw error;
        });

    } else {
        throw new ContainerUtizadoError( `O nó de id=${idContainer} já foi usado!` );
    }

}

export function esconderFilhos( id ) {

    const container = document.getElementById( id );

    Array.from( container.children ).forEach( element => {
        element.style.display = "none";
    });

}

export function mostrar( id ) {
    document.getElementById( id ).style.display = "block";
}

export function esconder( id ) {
    document.getElementById( id ).style.display = "none";
}

export function esconderMostrar( idEsconder, idMostrar ) {
    esconderFilhos( idEsconder );
    mostrar( idMostrar );
}

export async function carregarSelect( url, select, propriedades ) {

    const response = await customFetchJWT( url, "GET" );
    const data = await response.json();

    if ( response.ok ) {
        select.innerHTML = "";
        data.forEach( ( dado, index ) =>{
            select.append( criarOption( dado[propriedades.id], dado[propriedades.label] ) );
        });
    } else {
        console.log( "erro: " + JSON.stringify( data ) );
    }

}
