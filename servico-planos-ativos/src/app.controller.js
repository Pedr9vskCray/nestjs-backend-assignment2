import { Controller, Dependencies, Get, Bind, Body, Param} from '@nestjs/common';
import { AppService } from './app.service';
import { MessagePattern, EventPattern } from '@nestjs/microservices'


@Controller()
@Dependencies(AppService)
export class AppController {

  constructor(appService) {
    this.appService = appService;
  }

  @Get('/planosativos/:codass')
  @Bind(Param('codass'))
  async retornaPlanosAtivos(codigo){
    const resp = await this.appService.checkPlanoAtivo(codigo)
    return {"status": resp};
  }

  @EventPattern('eventoNovoPagamento')
  processaEvento(dados){
    console.log('evento capturado, processando dados: \n')
    console.log(dados);
  }
}
