import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { ServicoGestao} from '../domain/services/ServicoGestao';
import { iServicoGestao } from '../domain/services/ServicoGestao';

@Injectable()
@Dependencies(ServicoGestao)
export class MostraClientes{
    #servicoGestao;

    constructor(servicoGestao){
        validate(servicoGestao, iServicoGestao)
        this.#servicoGestao = servicoGestao;
    }

    async run(){
        const resp = await this.#servicoGestao.clienteService.clienteRep.todos()
        console.log(resp)
        return resp
    }
}