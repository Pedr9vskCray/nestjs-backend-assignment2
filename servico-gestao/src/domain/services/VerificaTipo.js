import { Injectable } from '@nestjs/common';
import { MoreThan } from 'typeorm';
import { LessThan } from 'typeorm';

export class iVerificaTipo{
    verificaTipo(assinaturas, tipo){}
}

@Injectable()
export class VerificaTipo extends iVerificaTipo{
   async verificaTipo(assinaturasRep, tipo){

    tipo = tipo.toUpperCase();

    const dataLimite = new Date();
    dataLimite.setDate(dataLimite.getDate() - 30);

    switch (tipo){
            case "TODOS":
                const assTODOS = await assinaturasRep.find({relations: ['plano', 'cliente']});
                return assTODOS;
            case "ATIVOS":
                const assATIVOS = await assinaturasRep.find({
                    where: {
                        dataUltimoPagamento: MoreThan(dataLimite)
                    },
                    relations: ['plano', 'cliente']
                })
                return assATIVOS;
            case "CANCELADOS":
                const assCANCELADOS = await assinaturasRep.find({
                    where: {
                        dataUltimoPagamento: LessThan(dataLimite)
                    },
                    relations: ['plano', 'cliente']
                })
                return assCANCELADOS;
            default:
                throw new Error("Nenhum tipo especificado para a consulta.")
        }
    
   }
}