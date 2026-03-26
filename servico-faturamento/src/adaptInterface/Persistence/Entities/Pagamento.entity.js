import { Entity, Column, PrimaryColumn, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { Assinatura } from "./Assinatura.entity"

@Entity('PAGAMENTO')
export class Pagamento{
    @PrimaryGeneratedColumn()
    codigo;
    @ManyToOne(() => Assinatura, {eager:true, nullable:false})
    @JoinColumn({ name: "codAss" })
    assinatura;
    @Column('float')
    valorPago;
    @Column('date')
    dataPagamento;
}