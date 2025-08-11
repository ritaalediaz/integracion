import { Entity, PrimaryColumn, Column, PrimaryGeneratedColumn } from 'typeorm';
//esto es lo q crea las tablas en la base de datos
@Entity('ciudades') //entidad relaciones mi objeto con la estructura de la tabla. en entity va el nombre de la tabla
export class Ciudad {
      
@PrimaryGeneratedColumn()//va la primemaryki
idCiudad : number;

 
@Column() //x cada decorador va un atributo 
private nombre : string;
constructor (id : number, nombre : string) {
this.idCiudad = id;
this.nombre = nombre;
}

public getIdCiudad(): number { return this.idCiudad; }
public setIdCiudad(idCiudad: number): void { this.idCiudad = idCiudad; }
public getNombre(): string { return this.nombre; }
public setNombre(nombre: string): void { this.nombre = nombre; }
}
