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
