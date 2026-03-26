import { Injectable, Dependencies } from '@nestjs/common';
import cacheData from './cache/planosAtivosCache.json' with { type: "json" };
import { HttpService } from '@nestjs/axios';
import { catchError } from 'rxjs/operators';
import { firstValueFrom } from 'rxjs';

@Injectable()
@Dependencies(HttpService)
export class AppService {

  constructor(httpservice){
    this.httpService = httpservice;
  }

  cache = [...cacheData];

  async checkPlanoAtivo(codigo){
    const tryCache = this.checkCache(codigo);

    if (tryCache === -1){
        const response = await firstValueFrom(
            this.httpService.get('http://localhost:3003/checkAssinatura/' + codigo).pipe(
                catchError(error => { throw new Error('Falha de acesso: ' + error.message) })
        ));

        const novaAssinatura = response.data;

        this.addCache(novaAssinatura);

        return novaAssinatura.status;

    } else {
        return tryCache;
    }
  }

  checkCache(codigo){
    for (const assinatura of this.cache){
        if (assinatura.codigo == codigo){
            return assinatura.status;
        }
    }
    return -1;
  }

  addCache(novaAssinatura){
    const existe = this.cache.find(a => a.codigo == novaAssinatura.codigo);

    if (!existe){
        this.cache.push(novaAssinatura);
    }
  }
}