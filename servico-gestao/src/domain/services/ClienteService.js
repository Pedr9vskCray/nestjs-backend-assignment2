import { Injectable, Dependencies } from '@nestjs/common';
import { validate } from 'bycontract'
import { iClienteModelRepository } from '../repositories/iClienteModelRepository';
import { ClienteRepositoryORM } from '../../adaptInterface/Persistence/Repositories/ClienteORM.repository';

export class iClienteService{
    clienteRep;
}

@Injectable()
@Dependencies(ClienteRepositoryORM)
export class ClienteService extends iClienteService{
    clienteRep;

    constructor(clienteRep){
        super();
        validate(clienteRep, iClienteModelRepository)
        this.clienteRep = clienteRep;
    }
}
