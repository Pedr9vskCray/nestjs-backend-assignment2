import { Entity } from 'typeorm';
import { Column, PrimaryColumn } from 'typeorm';

@Entity('PLANO')
export class Plano{
    @PrimaryColumn('bigint')
    codigo;
    @Column('text')
    nome;
    @Column('float')
    custoMensal;
    @Column('date')
    data;
    @Column('text')
    descricao;
}