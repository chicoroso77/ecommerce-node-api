import { Categoria } from "./modules/catalogo/domain/categoria.entity";
import { RecuperarCategoriaProps } from "./modules/catalogo/domain/categoria.types";
import { CategoriaMap } from "./modules/catalogo/mappers/categoria.map";
import { DomainException } from "./shared/domain/domain.exception";
import { read, readFile, writeFile } from "fs";

try {

    ///////////////////
    //criar Categoria//
    ///////////////////

    let categoria: Categoria;
    categoria = Categoria.criar({ nome: "mesa" });
    console.log(categoria);
    
    ///////////////////////
    //Recuperar Categoria//
    ///////////////////////

    let propsCategoria: RecuperarCategoriaProps = {
        id: 'e16db00e-bfac-4e10-a5a8-555afa889779',
        nome: 'cama'
    };
    let categoria2: Categoria = Categoria.recuperar(propsCategoria);
    console.log(categoria2);

    //////////////////////////////////////////////////////
    //Persistindo e Recuperando em Arquivo - File System//
    //////////////////////////////////////////////////////

    let arrayCategorias = [];
    arrayCategorias.push(categoria.toDTO());
    arrayCategorias.push(categoria2.toDTO());

    writeFile('categoria.json', JSON.stringify(arrayCategorias), function (error:any) {
        if (error) throw error;
        console.log('Arquivo Salvo com sucesso!');
        readFile('categoria.json', function (error, dadoGravadoArquivo) {
        if (error) throw error;
        console.log('Leitura de Arquivo!');
        let categoriasSalvas: [] = JSON.parse(dadoGravadoArquivo.toString());
        categoriasSalvas.forEach(categoriaJSON => {
            console.log(categoriaJSON);
            console.log(CategoriaMap.toDomain(categoriaJSON));
        });

      });

    });

} 

catch (error:any) {
    if (error instanceof DomainException) {
        console.log('Execeção de Domínio');
        console.log(error.message);
    }
    else {
        console.log('Outras Exeções');
        console.log(error.message); 
    }
}

finally {
    console.log("Ação que deve ser executada em caso de sucesso e em caso de exceção.");
}
