

//Decorador @Module é usado para definir um módulo no NestJS, que é uma forma de organizar o código em unidades coesas.
//  O módulo de tema é responsável por agrupar os componentes relacionados aos temas, como o serviço e o controlador.

import { TypeOrmModule } from "@nestjs/typeorm/dist/typeorm.module";
import { Categoria } from "../entities/categoria.entity";
import { Module } from "@nestjs/common/decorators/modules/module.decorator";
import { CategoriaService } from "./categoria.service";
import { CategoriaController } from "../controllers/categoria.controller";

@Module({//Configuração do módulo de tema, especificando as importações, controladores e provedores necessários para o funcionamento do módulo.


    //Importação de módulos necessários para o módulo de tema:

    imports: [TypeOrmModule.forFeature([Categoria])],
    //Importa o TypeOrmModule para a entidade Tema, permitindo que o módulo de tema tenha acesso às operações de banco de dados relacionadas
    //  aos temas.



    //Registro de componentes do módulo do tema:

    controllers: [CategoriaController],
    //Registra o controlador de tema(TemaController), que é responsável por lidar com as requisições HTTP relacionadas aos temas.

    providers: [CategoriaService],
    //Registra o serviço de tema(TemaService), que é responsável por lidar com a lógica de negócios relacionada aos temas.

    exports: [CategoriaService]//Exporta o serviço de tema(TemaService), permitindo que ele seja usado em outros módulos, 
    // como o módulo principal da aplicação (AppModule).
})
export class CategoriaModule { }/*Exporta a classe do módulo de categoria(CategoriaModule), tornando-a disponível para ser importada em outros módulos,
 como o módulo principal da aplicação (AppModule) */

