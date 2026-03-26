import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MoreThan } from 'typeorm';
import { Assinatura } from '../Entities/Assinatura.entity';
import { AssinaturaModel } from '../../../domain/entities/AssinaturaModel';
import { iAssinaturaModelRepository } from '../../../domain/repositories/iAssinaturaModelRepository';
import { iVerificaTipo } from '../../../domain/services/VerificaTipo';
import { VerificaTipo } from '../../../domain/services/VerificaTipo';

@Injectable()
@Dependencies(getRepositoryToken(Assinatura), VerificaTipo)
export class AssinaturaRepositoryORM extends iAssinaturaModelRepository{
    #assinaturasRep;
    verificaTipo;

    constructor(assinaturas, VerificaTipo){
        super();
        this.#assinaturasRep = assinaturas;
        this.verificaTipo = VerificaTipo;
    }

    calcularStatus(ass) {
        const dataLimite = new Date(ass.dataUltimoPagamento);
        dataLimite.setDate(dataLimite.getDate() + 30);

        return dataLimite >= new Date() ? "ATIVO" : "CANCELADO";
    }

    async cadastra(novaAssinatura){

        // logica de datas
        const hoje = new Date();
        const inicio = hoje.toISOString().split('T')[0];
        const addAno = new Date(hoje);
        addAno.setFullYear(hoje.getFullYear() + 1);
        const fim = addAno.toISOString().split('T')[0];

        // preparando o objeto para inserir
        const addAssinatura = new Assinatura()
        addAssinatura.plano = { codigo: novaAssinatura.codPlano };
        addAssinatura.cliente = { codigo: novaAssinatura.codCli };
        addAssinatura.inicioFidelidade = inicio;
        addAssinatura.fimFidelidade = fim;
        addAssinatura.dataUltimoPagamento = inicio;
        addAssinatura.custoFinal = novaAssinatura.custoFinal;
        addAssinatura.descricao = novaAssinatura.descricao;

        // salvando a nova assinatura
        const resp = await this.#assinaturasRep.save(addAssinatura);
        const assinaturaCompleta = await this.#assinaturasRep.findOne({
            where: { codigo: resp.codigo },
            relations: ['plano', 'cliente']
        });

        return assinaturaCompleta;
    }   

    async consultaPorTipo(tipo){
        const resp = await this.verificaTipo.verificaTipo(this.#assinaturasRep, tipo)
        return resp.map(ass => ({
            ...ass,
            status: this.calcularStatus(ass)
        }));
    }

    async consultaPorCodigoCliente(codigo){
    const resp = await this.#assinaturasRep.find({
        where: {
            cliente: {
                codigo: codigo
            }
        },
        relations: ['cliente', 'plano']
    });

    return resp.map(ass => ({
        ...ass,
        status: this.calcularStatus(ass)
    }));
}

    async consultaPorCodigoPlano(codigo){
    const resp = await this.#assinaturasRep.find({
        where: {
            plano: {
                codigo: codigo
            }
        },
        relations: ['plano', 'cliente']
    });

    return resp.map(ass => ({
        ...ass,
        status: this.calcularStatus(ass)
    }));
}

    async atualizaAssinatura(dto){
        const dataUltimoPagamento = dto.dataPagamento;
        const codAss = dto.codigo;

        const resp = await this.#assinaturasRep.findOne({
            where: {codigo: codAss}
        })

        if (!resp) {
            throw new Error('Assinatura Não Encontrada');
        }

        resp.dataUltimoPagamento = dataUltimoPagamento;

        await this.#assinaturasRep.save(resp);
        return AssinaturaRepositoryORM.createFromObject(resp);
    }

    static createFromObject({codigo, codPlano, codCli, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao}){
        return new AssinaturaModel(codigo, codPlano, codCli, inicioFidelidade, fimFidelidade, dataUltimoPagamento, custoFinal, descricao);
    }
}