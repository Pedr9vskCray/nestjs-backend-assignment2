import { Injectable, Dependencies } from '@nestjs/common';
import { validate } from 'bycontract'
import { iPlanoModelRepository } from '../repositories/iPlanoModelRepository';
import { PlanoRepositoryORM } from '../../adaptInterface/Persistence/Repositories/PlanoORM.repository';

export class iPLanoService{
    planoRep;
}

@Injectable()
@Dependencies(PlanoRepositoryORM)
export class PlanoService extends iPLanoService{
    planoRep;

    constructor(planoRep){
        super();
        validate(planoRep, iPlanoModelRepository)
        this.planoRep = planoRep;
    }
}