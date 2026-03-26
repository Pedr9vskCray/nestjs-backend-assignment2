import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { ServicoGestao} from '../domain/services/ServicoGestao';
import { iServicoGestao } from '../domain/services/ServicoGestao';

@Injectable()
@Dependencies(ServicoGestao)
export class MostraPlanos{
    #servicoGestao;

    constructor(servicoGestao){
        validate(servicoGestao, iServicoGestao)
        this.#servicoGestao = servicoGestao;
    }

    async run(){
        const resp = await this.#servicoGestao.planoService.planoRep.todos()
        console.log(resp)
        return resp
    }

    async patchPlano(codigo, custoMensal){
        return await this.#servicoGestao.planoService.planoRep.atualizaCustoMensal(codigo, custoMensal)
    }
}