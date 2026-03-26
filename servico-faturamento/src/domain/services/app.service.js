import { Injectable, Dependencies, Inject } from '@nestjs/common';
import { PagamentoRepositoryORM } from '../../adaptInterface/Persistence/Repositories/PagamentoORM.repository';
import { HttpService } from '@nestjs/axios';
import { catchError } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';

@Injectable()
@Dependencies(PagamentoRepositoryORM, 'CLIENTE_GESTAO', 'CLIENTE_PLANOS_ATIVOS', HttpService)
export class AppService {

  constructor(pagamentoRep, clienteGestao, clientePlanosAtivos, httpService) {
    this.pagamentoRep = pagamentoRep;
    this.clienteGestao = clienteGestao;
    this.clientePlanosAtivos = clientePlanosAtivos;
    this.httpService = httpService;
  }

  async efetuarPagamento(dto){
    const resp = await this.pagamentoRep.registrarPagamento(dto)

    this.notifServicoGestao(resp);
    this.notifServicoPlanosAtivos(resp);

    const pagamento = {
      codigo: resp.assinatura.codigo,
      dataPagamento: resp.dataPagamento
    }

    const response = await firstValueFrom(
      this.httpService
        .post('http://localhost:3003/atualizaAssinatura', pagamento)
        .pipe(
          catchError(error => {
            throw new Error('Falha de acesso: ' + error.message);
          })
        )
    )

    return resp;
  }

  async notifServicoGestao(dto){
    const pattern = 'eventoNovoPagamento'
    this.clienteGestao.emit(pattern, dto);
  }

  async notifServicoPlanosAtivos(dto){
    const pattern = 'eventoNovoPagamento'
    this.clientePlanosAtivos.emit(pattern, dto);
  }
}