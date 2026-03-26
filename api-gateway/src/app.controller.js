import { Controller, Dependencies, Get, Bind, Param, Patch, Post, Body } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
@Dependencies(AppService)
export class AppController {
  constructor(appService) {
    this.appService = appService;
  }

  @Get('checkAssinatura/:codass')
  @Bind(Param('codass'))
  async checkAssinaturas(codigo){
    const response = await this.appService.getAss()
    console.log('DEBUG:', response);

    for (const ass of response){
      if (ass.codigo == codigo){  
        return ass;
      }
    }
  }

  @Post('atualizaAssinatura')
  @Bind(Body())
  async atualizaAssinatura(dto){
    const response = await this.appService.attAss(dto);
    console.log('DEBUG:', response);
    
  }
}
