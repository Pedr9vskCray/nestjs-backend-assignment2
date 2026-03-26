import { Entity } from 'typeorm';
import { Column, PrimaryColumn } from 'typeorm';

@Entity('CLIENTE')
export class Cliente{
    @PrimaryColumn('bigint')
    codigo;
    @Column('text')
    nome;
    @Column('text')
    email;
}