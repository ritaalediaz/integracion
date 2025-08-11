import { Injectable, NotFoundException } from '@nestjs/common';
import { HttpException, HttpStatus } from '@nestjs/common';
import { CiudadDTO } from './dto/create-ciudad.dto';
//import { UpdateCiudadDto } from './dto/update-ciudad.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOneOptions, Repository } from 'typeorm';
import { Ciudad } from './entities/ciudad.entity';

@Injectable()
export class CiudadService {
  private ciudades: Ciudad[] = [];
  
  constructor(@InjectRepository(Ciudad)
    private readonly ciudadRepository: Repository<Ciudad>,
  ) {}

/* public async getAllRaw():Promise<Ciudad[]> {
let datos = await this.ciudadRepository.query('SELECT * FROM ciudad');

datos.forEach((element) => {
//let ciudad: Ciudad = new Ciudad(element[`idCiudad`], element[`nombre`]);
let ciudad: Ciudad = new Ciudad(element.idCiudad, element.nombre);
this.ciudades.push(ciudad); 
});
return this.ciudades;
}*/

 //el metodo getAll trae todas las ciudades 

public async getAll(): Promise<Ciudad[]> {
    let ciudades: Ciudad[] = await this.ciudadRepository.find();
    return this.ciudades;
  }

 //metodo donde se le pasa el id x parametro y retorna una ciudad en particular en vez de un arreglo de ciudades
 //con el metodo findOne
 public async getById(id: number): Promise<Ciudad> {
    try {
      const criterio: FindOneOptions = { where: { idCiudad: id } };
      let ciudad:Ciudad|null = await this.ciudadRepository.findOne(criterio);
      if (ciudad) return ciudad;
      throw new NotFoundException('La ciudad no se encuentra');
    } catch (error) {
      throw new HttpException({
          status: HttpStatus.NOT_FOUND,
          error: 'Error en la busqueda de ciudad ' + id + ' : ' + error,
        },
        HttpStatus.NOT_FOUND,);
    }
  }
  //POST para agregar una ciudad con el metodo save
  public async addCiudad(ciudadDTO : CiudadDTO) : Promise<Ciudad> {
    try {
       let ciudad : Ciudad = await this.ciudadRepository.save( new Ciudad(0,
           ciudadDTO.nombre 
       ) );
       if (ciudad.getIdCiudad())
          return ciudad;
       else
          throw new NotFoundException('No se pudo crear la ciudad');
    } catch (error) {
          throw new HttpException( { status : HttpStatus.NOT_FOUND, 
                error : 'Error en la creacion de ciudad '+error}, HttpStatus.NOT_FOUND);
    }
 }
//UPDATE -PUT  validar en DTO para que funcione en postman
public async updateCiudad(id: number, ciudadDTO : CiudadDTO) : Promise<Ciudad> {
 try {
    const criterio: FindOneOptions = { where: { idCiudad: id } };
    let ciudad = await this.ciudadRepository.findOne(criterio);
     //let ciudad : Ciudad = await this.ciudadRepository.findOne(criterio);
     if (!ciudad)
        throw new NotFoundException('No se encuentra la ciudad');
     else
        ciudad.setNombre(ciudadDTO.nombre);
     ciudad = await this.ciudadRepository.save(ciudad);
     return ciudad;
  } catch (error) {
        throw new HttpException( { status : HttpStatus.NOT_FOUND, 
              error : 'Error en la actualizacion de ciudad '+error}, HttpStatus.NOT_FOUND);
  }
}
//DELETE buscamos q ciudad queremos actualizar y cuando se encietra se gusrda la ciudad
public async deleteCiudad(id : number) : Promise<boolean> {
  try {
     let criterio: FindOneOptions = { where: { idCiudad: id }};//establesco un criterio
     let ciudad = await this.ciudadRepository.findOne(criterio);//busco para saber si la ciudad existe
     if (!ciudad)
        throw new NotFoundException('No se encuentra la ciudad');
     else
        await this.ciudadRepository.delete( ciudad.getIdCiudad() );//la elimino por condicion id
     return true;
  } catch (error) {
        throw new HttpException( { status : HttpStatus.NOT_FOUND, 
              error : 'Error en la eliminacion de ciudad '+error}, HttpStatus.NOT_FOUND);
  }
}

/*
  create(createCiudadDto: CreateCiudadDto) {
    return 'This action adds a new ciudad';
  }

  findOne(id: number) {
    return `This action returns a #${id} ciudad`;
  }

  update(id: number, updateCiudadDto: UpdateCiudadDto) {
    return `This action updates a #${id} ciudad`;
  }

  remove(id: number) {
    return `This action removes a #${id} ciudad`;
  }*/
}