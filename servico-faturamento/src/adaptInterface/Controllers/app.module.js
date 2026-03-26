import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from '../../domain/services/app.service';
import { Cliente } from '../Persistence/Entities/Cliente.entity';
import { Plano } from '../Persistence/Entities/Plano.entity';
import { Assinatura } from '../Persistence/Entities/Assinatura.entity';
import { Pagamento } from '../Persistence/Entities/Pagamento.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientsModule, Transport } from '@nestjs/microservices'
import { PagamentoRepositoryORM } from '../Persistence/Repositories/PagamentoORM.repository';
import { HttpModule } from '@nestjs/axios'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "sql10.freesqldatabase.com",
      port: 3306,
      username: "sql10819475",
      password: "VFHxi3SDKw",
      database: "sql10819475",
      synchronize: true,
      entities: [
        Cliente,
        Plano,
        Assinatura,
        Pagamento
    ],
    }),
    TypeOrmModule.forFeature([Cliente,Plano,Assinatura,Pagamento]),
    ClientsModule.register([
      {
        name: 'CLIENTE_GESTAO',
        transport: Transport.RMQ,
        options: {
          urls: ['amqps://wtebzyoz:icAHF93NWBDXnpm8a_sOlrk5SmzgLCEr@jaragua.lmq.cloudamqp.com/wtebzyoz'],
          queue: 'queue-1'
        }
      }
    ]),
    ClientsModule.register([
      {
        name: 'CLIENTE_PLANOS_ATIVOS',
        transport: Transport.RMQ,
        options: {
          urls: ['amqps://wtebzyoz:icAHF93NWBDXnpm8a_sOlrk5SmzgLCEr@jaragua.lmq.cloudamqp.com/wtebzyoz'],
          queue: 'queue-2'
        }
      }
    ]),
    HttpModule
  ],
  controllers: [AppController],
  providers: [AppService, PagamentoRepositoryORM]
})
export class AppModule {} 