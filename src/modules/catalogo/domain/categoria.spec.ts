import { describe, expect, test } from "vitest";
import { CriarCategoriaProps, RecuperarCategoriaProps } from "./categoria.types";
import { Categoria } from "./categoria.entity";
import { NomeCategoriaTamanhoMaximoInvalido, NomeCategoriaTamanhoMinimoInvalido } from "./categoria.exception";
import { IDEntityUUIDInvalid } from "../../../shared/domain/domain.exception";

//Suite (conjuntos) de Testes de Unidade - Entidade de Domínio
//Usando a descrição, você pode definir como um conjunto de testes ou benchmarks relacionados
describe ('Entidade de Domínio: Criar Categoria', () => {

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

describe ('Entidade de Domínio: Recuperar Categoria', () => {
    
    test('Deve recuperar uma categoria válida', async () => {

        //Dado (Given)
        const categoriaValida: RecuperarCategoriaProps = {
        id: 'e16db00e-bfac-4e10-a5a8-555afa889779',
        nome: 'cama'
        };

        //Quando (When) e Então (Then) 
        expect(Categoria.recuperar(categoriaValida))
        .to.be instanceof(Categoria);

    });

    test('Não deve Recuperar Categoria com ID Inválido (UUID Inválido)', async () => {

        //Dado (Given)
        //Nome menor que três caracteres
        const categoriaInvalido: RecuperarCategoriaProps = {
            id: '1234',
            nome: 'cama'
        };
        //Quando (When) e Então (Then) 
        expect(() => Categoria.recuperar(categoriaInvalido))
            .toThrowError(IDEntityUUIDInvalid);
    });

    test('Não deve Recuperar Categoria Com Nome Inválido (Tamanho Mínimo)', async () => {

        //Dado (Given)
        //Nome menor que três caracteres
        const categoriaInvalido: RecuperarCategoriaProps = {
            id: 'e16db00e-bfac-4e10-a5a8-555afa889779',
            nome: 'ma'
        };
        //Quando (When) e Então (Then) 
        expect(() => Categoria.recuperar(categoriaInvalido))
            .toThrowError(NomeCategoriaTamanhoMinimoInvalido);
    });

    test('Não deve Recuperar Categoria Com Nome Inválido (Tamanho Máximo)', async () => {

        //Dado (Given)
        //Nome maior que 50 caracteres
        const categoriaInvalido: RecuperarCategoriaProps = {
            id: 'e16db00e-bfac-4e10-a5a8-555afa889779',
            nome: '123456789123456789123456789123456789123456789123456'
        };
        //Quando (When) e Então (Then) 
        expect(() => Categoria.recuperar(categoriaInvalido))
            .toThrowError(NomeCategoriaTamanhoMaximoInvalido);
    });
    

});