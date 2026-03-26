import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MoreThan } from 'typeorm';
import { Plano } from '../Entities/Plano.entity';
import { PlanoModel } from '../../../domain/entities/PlanoModel';
import { iPlanoModelRepository } from '../../../domain/repositories/iPlanoModelRepository';

@Injectable()
@Dependencies(getRepositoryToken(Plano))
export class PlanoRepositoryORM extends iPlanoModelRepository{
    #planosRep;

    constructor(planos){
        super();
        this.#planosRep = planos;
    }

    async todos(){
        const resp = await this.#planosRep.find()
        return resp.map(plano => PlanoRepositoryORM.createFromObject(plano));
    }

    async atualizaCustoMensal(codigo, custoMensal){
        const resp = await this.#planosRep.update({codigo: codigo}, {custoMensal: custoMensal});
        const planoAtualizado = await this.#planosRep.findOne({where: {codigo}});
        return PlanoRepositoryORM.createFromObject(planoAtualizado);
    }

    static createFromObject({codigo, nome, custoMensal, data, descricao}){
        return new PlanoModel(codigo, nome, custoMensal, data, descricao);
    }
}