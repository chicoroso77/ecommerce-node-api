import { describe, expect, test } from "vitest";
import { CriarCategoriaProps } from "./categoria.types";
import { Categoria } from "./categoria.entity";
import { NomeCategoriaTamanhoMaximoInvalido, NomeCategoriaTamanhoMinimoInvalido } from "./categoria.exception";

//Suite (conjuntos) de Testes de Unidade - Entidade de Domínio
//Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados
describe ('Entidade de Domínio: Categoria', () => {

    //Teste define um conjunto de expectativas relacionadas.
    test('Deve criar uma categoria válida', async () => {
        
        //Dado (Given) - Cenário de teste
        const categoriaValida: CriarCategoriaProps = {
            nome: 'cama'
        };

        //Quando (When) e Então (Then) - Ação e Resultado esperado
        //Então (Then) - Verificação das expectativas
        expect(Categoria.criar(categoriaValida))
         .to.be instanceof(Categoria);

    });

    test ('Não deve criar uma categoria com nome inválido (Tamanho Mínimo)', async () => {
        //Dado (Given) - Cenário de teste
        //Nome menor que três caracteres
        const categoriaInvalido: CriarCategoriaProps = {
            nome: 'ca'
        };

        //Quando (When) e Então (Then) - Ação e Resultado esperado
        expect(() => Categoria.criar(categoriaInvalido))
            .toThrowError(NomeCategoriaTamanhoMinimoInvalido)

    });

    test ('Não deve criar uma categoria com nome inválido (Tamanho Máximo)', async () => {
        //Dado (Given) - Cenário de teste
        //Nome maior que 50 caracteres
        const categoriaInvalido: CriarCategoriaProps = {
            nome: 'c'.repeat(51)
        };

        //Quando (When) e Então (Then) - Ação e Resultado esperado
        expect(() => Categoria.criar(categoriaInvalido))
            .toThrowError(NomeCategoriaTamanhoMaximoInvalido)

    });

});