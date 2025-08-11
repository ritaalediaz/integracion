import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn, OneToMany, OneToOne } from 'typeorm';
import {Director} from 'src/director/entities/director.entity';
import {Clase} from 'src/clase/entities/clase.entity';
//esto es lo q crea las tablas en la base de datos

@Entity('escuelas') 
export class Escuela {
@PrimaryGeneratedColumn()//va la primemarykey
idEscuela : number;

 @Column() //x cada decorador va un atributo 
nombre : string;

 @Column() 
domicilio : string;
    
@OneToOne(() => Director) //relacion uno a uno
director: Director;

@OneToMany(() => Clase, clase => clase.escuela) //relacion uno a muchos
clases: Clase[]; 
}

//@OneToOne   1director tiene 1 escuela
//@OneToMany  1 escuela tiene muchas clases
//@ManyToOne  muchas clases tienen 1 escuela
//@JoinColumn  relaciona las tablas
//@ManyToMany muchos a muchos donde se genera una tabla intermedia 