import { Controller, Dependencies, Get, Post, Bind, Body, Param, Patch} from '@nestjs/common';
import { Assinatura } from '../Persistence/Entities/Assinatura.entity';
import { Cliente } from '../Persistence/Entities/Cliente.entity';
import { Plano } from '../Persistence/Entities/Plano.entity';
import { Pagamento } from '../Persistence/Entities/Pagamento.entity';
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
import { MessagePattern, EventPattern } from '@nestjs/microservices'

@Controller('gestao')
@Dependencies(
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
)
export class AppController{
  constructor(
    assinaturaRep,
    clienteRep,
    planoRep,
    mostraAssinaturas,
    mostraClientes,
    mostraPlanos,
    assinaturaService,
    clienteService,
    planoService,
    servicoGestao,
    VerificaTipo
  ){
    this.assinaturaRep = assinaturaRep;
    this.clienteRep = clienteRep;
    this.planoRep = planoRep;
    this.mostraAssinaturas = mostraAssinaturas;
    this.mostraClientes = mostraClientes;
    this.mostraPlanos = mostraPlanos;
    this.assinaturaService = assinaturaService;
    this.clienteService = clienteService;
    this.planoService = planoService;
    this.servicoGestao = servicoGestao;
    this.VerificaTipo = VerificaTipo;
  }

  @Get('clientes')
  async retornaClientes(){
    return await this.mostraClientes.run()
  }

  @Get('planos')
  async retornaPlanos(){
    return await this.mostraPlanos.run()
  }

  @Patch('planos/:idPlano')
  @Bind(Param('idPlano'), Body())
  async atualizaCustoMensal(codigo, dados){
    return await this.mostraPlanos.patchPlano(codigo, dados.custoMensal);
  }

  @Post('assinaturas')
  @Bind(Body())
  async addAssinatura(dados){
    return await this.mostraAssinaturas.postAss(dados);
  }

  @Get('assinaturas/:tipo')
  @Bind(Param('tipo'))
  async retornaPorTipo(tipo){
    return await this.mostraAssinaturas.byTipo(tipo);
  }

  @Get('assinaturascliente/:codcli')
  @Bind(Param('codcli'))
  async retornaPorCliente(codigo){
    return await this.mostraAssinaturas.byCodCliente(codigo);
  }

  @Get('assinaturasplano/:codplano')
  @Bind(Param('codplano'))
  async retornaPorPlano(codigo){
    return await this.mostraAssinaturas.byCodPlano(codigo);
  }

  @Patch('assinaturasAtt')
  @Bind(Body())
  async atualizaAssinatura(dto){
    const resp = await this.mostraAssinaturas.attAss(dto);
    console.log('Assinatura Atualizada: ' + resp);
  }

  @EventPattern('eventoNovoPagamento')
  processaEvento(dados){
    console.log('evento capturado, processando dados: \n')
    console.log(dados);
  }
}