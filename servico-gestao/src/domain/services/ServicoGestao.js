import { Injectable, Dependencies } from '@nestjs/common';
import { validate } from 'bycontract'
import { ClienteService } from './ClienteService';
import { PlanoService } from './PlanoService';
import { AssinaturaService } from './AssinaturaService';
import { iClienteService } from './ClienteService';
import { iPLanoService } from './PlanoService';
import { iAssinaturaService } from './AssinaturaService';

export class iServicoGestao{
    clienteService;
    planoService;
    assinaturaService;
}

@Injectable()
@Dependencies(ClienteService, PlanoService, AssinaturaService)
export class ServicoGestao extends iServicoGestao{
    clienteService;
    planoService;
    assinaturaService;

    constructor(clienteService, planoService, assinaturaService){
        super();
        validate(clienteService, iClienteService);
        validate(planoService, iPLanoService);
        validate(assinaturaService, iAssinaturaService);

        this.clienteService = clienteService;
        this.planoService = planoService;
        this.assinaturaService = assinaturaService;
    }
}