import { Injectable, Dependencies } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { catchError } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';

@Injectable()
@Dependencies(HttpService)
export class AppService {

  constructor(httpService){
    this.httpService = httpService;
  }

  async getAss(){
    const response = await firstValueFrom(
      this.httpService
        .get('http://localhost:3000/gestao/assinaturas/TODOS')
        .pipe(
          catchError(error => {
            throw new Error('Falha de acesso: ' + error.message);
          })
        )
    );

    return response.data;
  }

  async attAss(dto){
    const response = await firstValueFrom(
      this.httpService
        .patch('http://localhost:3000/gestao/assinaturasAtt', dto)
        .pipe(
          catchError(error => {
            throw new Error('Falha de acesso: ' + error.message);
          })
        )
    )

    return response.data;
  }
}