import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CiudadModule } from './ciudad/ciudad.module';
import { DirectorModule } from './director/director.module';
import { EscuelaModule } from './escuela/escuela.module';
import { ClaseModule } from './clase/clase.module';
import { EstudianteModule } from './estudiante/estudiante.module';

@Module({
  imports: [
  TypeOrmModule.forRoot( {
"type": "mysql",
"host": "localhost",
"port": 3306,
"username": "root",
"password": "Erasmo00",
"database": "escolar",
"entities": [
"dist/**/**.entity{.ts,.js}"
],
"synchronize": true 

} ),
  CiudadModule,
  DirectorModule,
  EscuelaModule,
  ClaseModule,
  EstudianteModule,

  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
