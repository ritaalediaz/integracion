import {Entity, PrimaryGeneratedColumn, Column, OneToOne, JoinColumn} from 'typeorm';
import {Escuela} from 'src/escuela/entities/escuela.entity';

@Entity('director') // entidad relaciona mi objeto con la estructura de la tabla. en entity va el nombre de la tabla  
export class Director {
@PrimaryGeneratedColumn() // va la primary key
idDirector:number;

@Column({ length:100 })
nombre: string;

@OneToOne(() => Escuela)// se pasa como parametro como funcion anonima que devuelve un objeto del tipo al que se lo relaciona  
@JoinColumn()//indica q esta entidad tiene la foreign key
escuela: Escuela;
}
