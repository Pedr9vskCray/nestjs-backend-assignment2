import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Assinatura } from '../Persistence/Entities/Assinatura.entity';
import { Cliente } from '../Persistence/Entities/Cliente.entity';
import { Plano } from '../Persistence/Entities/Plano.entity';
import { Pagamento } from '../Persistence/Entities/Pagamento.entity';
import { AppController } from './app.controller';
import { AssinaturaRepositoryORM } from '../Persistence/Repositories/AssinaturaORM.repository';
import { ClienteRepositoryORM } from '../Persistence/Repositories/ClienteORM.repository';
import { PlanoRepositoryORM } from '../Persistence/Repositories/PlanoORM.repository';
import { MostraAssinaturas } from '../../application/MostraAssinaturas';
import { MostraClientes } from '../../application/MostraClientes';
import { MostraPlanos } from '../../application/MostraPlanos';
import { AssinaturaService } from '../../domain/services/AssinaturaService';
import { ClienteService } from '../../domain/services/ClienteService';
import { PlanoService } from '../../domain/services/PlanoService';
import { ServicoGestao } from '../../domain/services/ServicoGestao';
import { VerificaTipo } from '../../domain/services/VerificaTipo';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "mysql",
      host: "sql10.freesqldatabase.com",
      port: 3306,
      username: "sql10819475",
      password: "VFHxi3SDKw",
      database: "sql10819475",
      synchronize: false,
      entities: [
        Cliente,
        Plano,
        Assinatura,
        Pagamento
    ],
    }),
    TypeOrmModule.forFeature([Cliente,Plano,Assinatura,Pagamento])
  ],
  controllers: [AppController],
  providers: [
    AssinaturaRepositoryORM,
    ClienteRepositoryORM,
    PlanoRepositoryORM,
    MostraAssinaturas,
    MostraClientes,
    MostraPlanos,
    AssinaturaService,
    ClienteService,
    PlanoService,
    ServicoGestao,
    VerificaTipo
  ]
})
export class AppModule {}