import { Injectable, Dependencies } from '@nestjs/common';
import { validate } from 'bycontract'
import { iAssinaturaModelRepository } from '../repositories/iAssinaturaModelRepository';
import { AssinaturaRepositoryORM } from '../../adaptInterface/Persistence/Repositories/AssinaturaORM.repository';

export class iAssinaturaService{
    assinaturaRep;
}

@Injectable()
@Dependencies(AssinaturaRepositoryORM)
export class AssinaturaService extends iAssinaturaService{
    assinaturaRep;

    constructor(assinaturaRep){
        super();
        validate(assinaturaRep, iAssinaturaModelRepository)
        this.assinaturaRep = assinaturaRep;
    }
}