import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { MoreThan } from 'typeorm';
import { Cliente } from '../Entities/Cliente.entity'
import { ClienteModel } from '../../../domain/entities/ClienteModel';
import { iClienteModelRepository } from '../../../domain/repositories/iClienteModelRepository';

@Injectable()
@Dependencies(getRepositoryToken(Cliente))
export class ClienteRepositoryORM extends iClienteModelRepository{
    #clientesRep;

    constructor(clientes){
        super();
        this.#clientesRep = clientes;
    }

    async todos(){
        const resp = await this.#clientesRep.find();
        return resp.map(cliente =>
            ClienteRepositoryORM.createFromObject(cliente)
        );
    }

    static createFromObject({codigo, nome, email}){
        return new ClienteModel(codigo, nome, email);
    }
}