import { validate } from 'bycontract';
import { Injectable, Dependencies } from '@nestjs/common';
import { ServicoGestao} from '../domain/services/ServicoGestao';
import { iServicoGestao } from '../domain/services/ServicoGestao';

@Injectable()
@Dependencies(ServicoGestao)
export class MostraAssinaturas{
    #servicoGestao;

    constructor(servicoGestao){
        validate(servicoGestao, iServicoGestao)
        this.#servicoGestao = servicoGestao;
    }

    async postAss(novaAssinatura){
        const resp = await this.#servicoGestao.assinaturaService.assinaturaRep.cadastra(novaAssinatura);
        return resp;
    }

    async byTipo(tipo){
        return await this.#servicoGestao.assinaturaService.assinaturaRep.consultaPorTipo(tipo);
    }

    async byCodCliente(codigo){
        return await this.#servicoGestao.assinaturaService.assinaturaRep.consultaPorCodigoCliente(codigo);
    }

    async byCodPlano(codigo){
        return await this.#servicoGestao.assinaturaService.assinaturaRep.consultaPorCodigoPlano(codigo)
    }

    async attAss(dto){
        return await this.#servicoGestao.assinaturaService.assinaturaRep.atualizaAssinatura(dto);
    }
}