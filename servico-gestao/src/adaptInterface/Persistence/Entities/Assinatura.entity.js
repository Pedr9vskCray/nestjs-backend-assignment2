import { Entity, Column, PrimaryColumn, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Cliente } from "./Cliente.entity"
import { Plano } from "./Plano.entity"

@Entity('ASSINATURA')
export class Assinatura{
    @PrimaryGeneratedColumn()
    codigo;
    @ManyToOne(() => Plano, {eager:true, nullable:false})
    @JoinColumn({ name: "codPlano" })
    plano;
    @ManyToOne(() => Cliente, {eager:true, nullable:false})
    @JoinColumn({ name: "codCli" })
    cliente;
    @Column('date')
    inicioFidelidade;
    @Column('date')
    fimFidelidade;
    @Column('date')
    dataUltimoPagamento;
    @Column('float')
    custoFinal;
    @Column('text')
    descricao;
}