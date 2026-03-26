import { Controller, Dependencies, Get, Post, Bind, Body } from '@nestjs/common';
import { AppService } from '../../domain/services/app.service';

@Controller()
@Dependencies(AppService)
export class AppController {

  appService;

  constructor(appService) {
    this.appService = appService;
  }

  @Post('/registrarpagamento')
  @Bind(Body())
  async addPagamento(dto){
    return await this.appService.efetuarPagamento(dto);
  }
}