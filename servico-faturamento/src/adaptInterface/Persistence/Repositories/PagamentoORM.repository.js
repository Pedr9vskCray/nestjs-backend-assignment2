import { Injectable, Dependencies } from '@nestjs/common';
import { getRepositoryToken } from '@nestjs/typeorm';
import { PagamentoModel } from '../../../domain/entities/PagamentoModel';
import { Pagamento } from '../Entities/Pagamento.entity';
import { iPagamentoModelRepository } from '../../../domain/repositories/iPagamentoModelRepository';

@Injectable()
@Dependencies(getRepositoryToken(Pagamento))
export class PagamentoRepositoryORM extends iPagamentoModelRepository{
    #pagamentoRep;

    constructor(pagamentos){
        super();
        this.#pagamentoRep = pagamentos;
    }

    async registrarPagamento(dto){

        // logica de datas
        const data = new Date((dto.data.ano), (dto.data.mes - 1), (dto.data.dia)).toISOString().split('T')[0];

        // preparando o objeto para inserir
        const fazPagamento = new Pagamento()
        fazPagamento.assinatura = { codigo: dto.codAss };
        fazPagamento.valorPago = dto.valorPago
        fazPagamento.dataPagamento = data;

        // salvando o novo pagamento
        const resp = await this.#pagamentoRep.save(fazPagamento);
        const pagamentoEfetuado = await this.#pagamentoRep.findOne({
            where: {codigo: resp.codigo},
            relations: ['assinatura']
        });

        return pagamentoEfetuado;
    }
}