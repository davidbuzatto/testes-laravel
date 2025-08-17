class ContainerUtizadoError extends Error {
    constructor( ...params ) {
        super( ...params );
        if ( Error.captureStackTrace ) {
            Error.captureStackTrace( this, ContainerUtizadoError );
        }
    }
}

function iniciar() {

    carregar( "divParcial1", "parcial1.html" ).then( () => {
        console.log( "carga parcial 1 ok" );
    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }   
    });

    carregar( "divParcial2", "parcial2.html", { "nome": "David", "sobrenome": "Buzatto" }).then( () => {
        console.log( "carga parcial 2 ok" );
    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }
    });

    carregar( "divParcial2", "parcial2.html", { "nome": "David", "sobrenome": "Buzatto" }).then( () => {
        console.log( "carga parcial 2 ok" );
    }).catch( error => {
        if ( !( error instanceof ContainerUtizadoError ) ) {
            console.log( error );
        }
    });

}

async function carregar( idContainer, url, replaceObj = null ) {    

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

iniciar();