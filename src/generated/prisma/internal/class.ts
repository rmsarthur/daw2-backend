
                                                                     
                    
                                        
               
  
                                                               
  
                                                                   
  
                                                                            
   

import * as runtime from "@prisma/client/runtime/client"
import type * as Prisma from "./prismaNamespace.js"


const config: runtime.GetPrismaClientConfig = {
  "previewFeatures": [],
  "clientVersion": "7.10.1",
  "engineVersion": "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8",
  "activeProvider": "postgresql",
  "inlineSchema": "generator client {\n  provider = \"prisma-client\"\n  output   = \"../src/generated/prisma\"\n}\n\ndatasource db {\n  provider = \"postgresql\"\n}\n\nenum TipoUsuario {\n  ADMIN\n  INSTITUICAO\n  ADOTANTE\n}\n\nenum TipoResidencia {\n  CASA\n  APARTAMENTO\n  CHACARA\n  OUTRO\n}\n\nenum StatusMatch {\n  PENDENTE\n  EM_ANDAMENTO\n  APROVADO\n  CANCELADO\n}\n\nmodel Instituicao {\n  id_instituicao Int     @id @default(autoincrement())\n  cnpj           String  @unique @db.VarChar(14)\n  razao_social   String  @db.VarChar(200)\n  endereco       String  @db.VarChar(255)\n  foto           String? @db.VarChar(500)\n\n  animais  Animal[]\n  usuarios Usuario[]\n\n  @@map(\"instituicao\")\n}\n\nmodel Animal {\n  id_animal       Int       @id @default(autoincrement())\n  raca            String?   @db.VarChar(100)\n  tipo            String    @db.VarChar(50)\n  data_nascimento DateTime? @db.Date\n  detalhes        String?\n  foto            String?   @db.VarChar(500)\n  id_instituicao  Int\n\n  instituicao Instituicao    @relation(fields: [id_instituicao], references: [id_instituicao])\n  vacinas     AnimalVacina[]\n  matches     Match[]\n\n  @@index([id_instituicao])\n  @@map(\"animal\")\n}\n\nmodel Vacina {\n  id_vacina Int    @id @default(autoincrement())\n  nome      String @db.VarChar(150)\n\n  animais AnimalVacina[]\n\n  @@map(\"vacina\")\n}\n\nmodel AnimalVacina {\n  id_animal_vacina Int      @id @default(autoincrement())\n  id_animal        Int\n  id_vacina        Int\n  data_aplicacao   DateTime @db.Date\n\n  animal Animal @relation(fields: [id_animal], references: [id_animal])\n  vacina Vacina @relation(fields: [id_vacina], references: [id_vacina])\n\n  @@index([id_animal])\n  @@index([id_vacina])\n  @@map(\"animal_vacina\")\n}\n\nmodel Adotante {\n  id_adotante        Int            @id @default(autoincrement())\n  cpf                String         @unique @db.VarChar(11)\n  nome               String         @db.VarChar(200)\n  endereco           String         @db.VarChar(255)\n  tipo_residencia    TipoResidencia\n  possui_animais     Boolean\n  quantidade_animais Int\n  tipos_animais      String?\n\n  id_usuario Int?     @unique\n  usuario    Usuario? @relation(fields: [id_usuario], references: [id_usuario])\n\n  matches Match[]\n\n  @@map(\"adotante\")\n}\n\nmodel Match {\n  id_match    Int         @id @default(autoincrement())\n  id_adotante Int\n  id_animal   Int\n  data_pedido DateTime    @default(now())\n  status      StatusMatch @default(PENDENTE)\n\n  adotante Adotante @relation(fields: [id_adotante], references: [id_adotante])\n  animal   Animal   @relation(fields: [id_animal], references: [id_animal])\n\n  @@index([id_adotante])\n  @@index([id_animal])\n  @@map(\"match\")\n}\n\nmodel Usuario {\n  id_usuario Int         @id @default(autoincrement())\n  nome       String      @db.VarChar(200)\n  email      String      @unique @db.VarChar(255)\n  senha      String      @db.VarChar(255)\n  tipo       TipoUsuario @default(INSTITUICAO)\n\n  id_instituicao Int?\n  instituicao    Instituicao? @relation(fields: [id_instituicao], references: [id_instituicao])\n\n  adotante Adotante?\n}\n",
  "runtimeDataModel": {
    "models": {},
    "enums": {},
    "types": {}
  },
  "parameterizationSchema": {
    "strings": [],
    "graph": ""
  }
}

config.runtimeDataModel = JSON.parse("{\"models\":{\"Instituicao\":{\"fields\":[{\"name\":\"id_instituicao\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"cnpj\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"razao_social\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"endereco\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"foto\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"animais\",\"kind\":\"object\",\"type\":\"Animal\",\"relationName\":\"AnimalToInstituicao\"},{\"name\":\"usuarios\",\"kind\":\"object\",\"type\":\"Usuario\",\"relationName\":\"InstituicaoToUsuario\"}],\"dbName\":\"instituicao\",\"schema\":null},\"Animal\":{\"fields\":[{\"name\":\"id_animal\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"raca\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tipo\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"data_nascimento\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"detalhes\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"foto\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"id_instituicao\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"instituicao\",\"kind\":\"object\",\"type\":\"Instituicao\",\"relationName\":\"AnimalToInstituicao\"},{\"name\":\"vacinas\",\"kind\":\"object\",\"type\":\"AnimalVacina\",\"relationName\":\"AnimalToAnimalVacina\"},{\"name\":\"matches\",\"kind\":\"object\",\"type\":\"Match\",\"relationName\":\"AnimalToMatch\"}],\"dbName\":\"animal\",\"schema\":null},\"Vacina\":{\"fields\":[{\"name\":\"id_vacina\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nome\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"animais\",\"kind\":\"object\",\"type\":\"AnimalVacina\",\"relationName\":\"AnimalVacinaToVacina\"}],\"dbName\":\"vacina\",\"schema\":null},\"AnimalVacina\":{\"fields\":[{\"name\":\"id_animal_vacina\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"id_animal\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"id_vacina\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"data_aplicacao\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"animal\",\"kind\":\"object\",\"type\":\"Animal\",\"relationName\":\"AnimalToAnimalVacina\"},{\"name\":\"vacina\",\"kind\":\"object\",\"type\":\"Vacina\",\"relationName\":\"AnimalVacinaToVacina\"}],\"dbName\":\"animal_vacina\",\"schema\":null},\"Adotante\":{\"fields\":[{\"name\":\"id_adotante\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"cpf\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"nome\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"endereco\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tipo_residencia\",\"kind\":\"enum\",\"type\":\"TipoResidencia\"},{\"name\":\"possui_animais\",\"kind\":\"scalar\",\"type\":\"Boolean\"},{\"name\":\"quantidade_animais\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"tipos_animais\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"id_usuario\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"usuario\",\"kind\":\"object\",\"type\":\"Usuario\",\"relationName\":\"AdotanteToUsuario\"},{\"name\":\"matches\",\"kind\":\"object\",\"type\":\"Match\",\"relationName\":\"AdotanteToMatch\"}],\"dbName\":\"adotante\",\"schema\":null},\"Match\":{\"fields\":[{\"name\":\"id_match\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"id_adotante\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"id_animal\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"data_pedido\",\"kind\":\"scalar\",\"type\":\"DateTime\"},{\"name\":\"status\",\"kind\":\"enum\",\"type\":\"StatusMatch\"},{\"name\":\"adotante\",\"kind\":\"object\",\"type\":\"Adotante\",\"relationName\":\"AdotanteToMatch\"},{\"name\":\"animal\",\"kind\":\"object\",\"type\":\"Animal\",\"relationName\":\"AnimalToMatch\"}],\"dbName\":\"match\",\"schema\":null},\"Usuario\":{\"fields\":[{\"name\":\"id_usuario\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"nome\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"email\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"senha\",\"kind\":\"scalar\",\"type\":\"String\"},{\"name\":\"tipo\",\"kind\":\"enum\",\"type\":\"TipoUsuario\"},{\"name\":\"id_instituicao\",\"kind\":\"scalar\",\"type\":\"Int\"},{\"name\":\"instituicao\",\"kind\":\"object\",\"type\":\"Instituicao\",\"relationName\":\"InstituicaoToUsuario\"},{\"name\":\"adotante\",\"kind\":\"object\",\"type\":\"Adotante\",\"relationName\":\"AdotanteToUsuario\"}],\"dbName\":null,\"schema\":null}},\"enums\":{},\"types\":{}}")
config.parameterizationSchema = {
  strings: JSON.parse("[\"where\",\"orderBy\",\"cursor\",\"instituicao\",\"animal\",\"animais\",\"_count\",\"vacina\",\"vacinas\",\"adotante\",\"usuario\",\"matches\",\"usuarios\",\"Instituicao.findUnique\",\"Instituicao.findUniqueOrThrow\",\"Instituicao.findFirst\",\"Instituicao.findFirstOrThrow\",\"Instituicao.findMany\",\"data\",\"Instituicao.createOne\",\"Instituicao.createMany\",\"Instituicao.createManyAndReturn\",\"Instituicao.updateOne\",\"Instituicao.updateMany\",\"Instituicao.updateManyAndReturn\",\"create\",\"update\",\"Instituicao.upsertOne\",\"Instituicao.deleteOne\",\"Instituicao.deleteMany\",\"having\",\"_avg\",\"_sum\",\"_min\",\"_max\",\"Instituicao.groupBy\",\"Instituicao.aggregate\",\"Animal.findUnique\",\"Animal.findUniqueOrThrow\",\"Animal.findFirst\",\"Animal.findFirstOrThrow\",\"Animal.findMany\",\"Animal.createOne\",\"Animal.createMany\",\"Animal.createManyAndReturn\",\"Animal.updateOne\",\"Animal.updateMany\",\"Animal.updateManyAndReturn\",\"Animal.upsertOne\",\"Animal.deleteOne\",\"Animal.deleteMany\",\"Animal.groupBy\",\"Animal.aggregate\",\"Vacina.findUnique\",\"Vacina.findUniqueOrThrow\",\"Vacina.findFirst\",\"Vacina.findFirstOrThrow\",\"Vacina.findMany\",\"Vacina.createOne\",\"Vacina.createMany\",\"Vacina.createManyAndReturn\",\"Vacina.updateOne\",\"Vacina.updateMany\",\"Vacina.updateManyAndReturn\",\"Vacina.upsertOne\",\"Vacina.deleteOne\",\"Vacina.deleteMany\",\"Vacina.groupBy\",\"Vacina.aggregate\",\"AnimalVacina.findUnique\",\"AnimalVacina.findUniqueOrThrow\",\"AnimalVacina.findFirst\",\"AnimalVacina.findFirstOrThrow\",\"AnimalVacina.findMany\",\"AnimalVacina.createOne\",\"AnimalVacina.createMany\",\"AnimalVacina.createManyAndReturn\",\"AnimalVacina.updateOne\",\"AnimalVacina.updateMany\",\"AnimalVacina.updateManyAndReturn\",\"AnimalVacina.upsertOne\",\"AnimalVacina.deleteOne\",\"AnimalVacina.deleteMany\",\"AnimalVacina.groupBy\",\"AnimalVacina.aggregate\",\"Adotante.findUnique\",\"Adotante.findUniqueOrThrow\",\"Adotante.findFirst\",\"Adotante.findFirstOrThrow\",\"Adotante.findMany\",\"Adotante.createOne\",\"Adotante.createMany\",\"Adotante.createManyAndReturn\",\"Adotante.updateOne\",\"Adotante.updateMany\",\"Adotante.updateManyAndReturn\",\"Adotante.upsertOne\",\"Adotante.deleteOne\",\"Adotante.deleteMany\",\"Adotante.groupBy\",\"Adotante.aggregate\",\"Match.findUnique\",\"Match.findUniqueOrThrow\",\"Match.findFirst\",\"Match.findFirstOrThrow\",\"Match.findMany\",\"Match.createOne\",\"Match.createMany\",\"Match.createManyAndReturn\",\"Match.updateOne\",\"Match.updateMany\",\"Match.updateManyAndReturn\",\"Match.upsertOne\",\"Match.deleteOne\",\"Match.deleteMany\",\"Match.groupBy\",\"Match.aggregate\",\"Usuario.findUnique\",\"Usuario.findUniqueOrThrow\",\"Usuario.findFirst\",\"Usuario.findFirstOrThrow\",\"Usuario.findMany\",\"Usuario.createOne\",\"Usuario.createMany\",\"Usuario.createManyAndReturn\",\"Usuario.updateOne\",\"Usuario.updateMany\",\"Usuario.updateManyAndReturn\",\"Usuario.upsertOne\",\"Usuario.deleteOne\",\"Usuario.deleteMany\",\"Usuario.groupBy\",\"Usuario.aggregate\",\"AND\",\"OR\",\"NOT\",\"id_usuario\",\"nome\",\"email\",\"senha\",\"TipoUsuario\",\"tipo\",\"id_instituicao\",\"equals\",\"in\",\"notIn\",\"lt\",\"lte\",\"gt\",\"gte\",\"not\",\"contains\",\"startsWith\",\"endsWith\",\"id_match\",\"id_adotante\",\"id_animal\",\"data_pedido\",\"StatusMatch\",\"status\",\"cpf\",\"endereco\",\"TipoResidencia\",\"tipo_residencia\",\"possui_animais\",\"quantidade_animais\",\"tipos_animais\",\"every\",\"some\",\"none\",\"id_animal_vacina\",\"id_vacina\",\"data_aplicacao\",\"raca\",\"data_nascimento\",\"detalhes\",\"foto\",\"cnpj\",\"razao_social\",\"is\",\"isNot\",\"connectOrCreate\",\"upsert\",\"disconnect\",\"delete\",\"connect\",\"createMany\",\"set\",\"updateMany\",\"deleteMany\",\"increment\",\"decrement\",\"multiply\",\"divide\"]"),
  graph: "yANLcAoFAAD6AQAgDAAA-wEAIIUBAAD5AQAwhgEAABMAEIcBAAD5AQAwjgECAAAAAaEBAQDkAQAhsAEBAOgBACGxAQEAAAABsgEBAOQBACEBAAAAAQAgDQMAAIUCACAIAADuAQAgCwAA6gEAIIUBAACDAgAwhgEAAAMAEIcBAACDAgAwjQEBAOQBACGOAQIA5wEAIZwBAgDnAQAhrQEBAOgBACGuAUAAhAIAIa8BAQDoAQAhsAEBAOgBACEHAwAAnAMAIAgAANoCACALAAC9AgAgrQEAAIYCACCuAQAAhgIAIK8BAACGAgAgsAEAAIYCACANAwAAhQIAIAgAAO4BACALAADqAQAghQEAAIMCADCGAQAAAwAQhwEAAIMCADCNAQEA5AEAIY4BAgDnAQAhnAECAAAAAa0BAQDoAQAhrgFAAIQCACGvAQEA6AEAIbABAQDoAQAhAwAAAAMAIAEAAAQAMAIAAAUAIAkEAACAAgAgBwAAggIAIIUBAACBAgAwhgEAAAcAEIcBAACBAgAwnAECAOcBACGqAQIA5wEAIasBAgDnAQAhrAFAAP0BACECBAAAngMAIAcAAJ8DACAJBAAAgAIAIAcAAIICACCFAQAAgQIAMIYBAAAHABCHAQAAgQIAMJwBAgDnAQAhqgECAAAAAasBAgDnAQAhrAFAAP0BACEDAAAABwAgAQAACAAwAgAACQAgAwAAAAcAIAEAAAgAMAIAAAkAIAEAAAAHACAKBAAAgAIAIAkAAP8BACCFAQAA_AEAMIYBAAANABCHAQAA_AEAMJoBAgDnAQAhmwECAOcBACGcAQIA5wEAIZ0BQAD9AQAhnwEAAP4BnwEiAgQAAJ4DACAJAACdAwAgCgQAAIACACAJAAD_AQAghQEAAPwBADCGAQAADQAQhwEAAPwBADCaAQIAAAABmwECAOcBACGcAQIA5wEAIZ0BQAD9AQAhnwEAAP4BnwEiAwAAAA0AIAEAAA4AMAIAAA8AIAsDAAD3AQAgCQAA-AEAIIUBAAD0AQAwhgEAABEAEIcBAAD0AQAwiAECAOcBACGJAQEA5AEAIYoBAQDkAQAhiwEBAOQBACGNAQAA9QGNASKOAQIA9gEAIQEAAAARACAKBQAA-gEAIAwAAPsBACCFAQAA-QEAMIYBAAATABCHAQAA-QEAMI4BAgDnAQAhoQEBAOQBACGwAQEA6AEAIbEBAQDkAQAhsgEBAOQBACEBAAAAEwAgDgoAAOkBACALAADqAQAghQEAAOMBADCGAQAAFQAQhwEAAOMBADCIAQIA9gEAIYkBAQDkAQAhmwECAOcBACGgAQEA5AEAIaEBAQDkAQAhowEAAOUBowEipAEgAOYBACGlAQIA5wEAIaYBAQDoAQAhAQAAABUAIAMAAAANACABAAAOADACAAAPACABAAAADQAgAQAAAAcAIAEAAAANACADAwAAnAMAIAkAAJ0DACCOAQAAhgIAIAsDAAD3AQAgCQAA-AEAIIUBAAD0AQAwhgEAABEAEIcBAAD0AQAwiAECAAAAAYkBAQDkAQAhigEBAAAAAYsBAQDkAQAhjQEAAPUBjQEijgECAPYBACEDAAAAEQAgAQAAGwAwAgAAHAAgAQAAAAMAIAEAAAARACABAAAAAQAgAwUAAJoDACAMAACbAwAgsAEAAIYCACADAAAAEwAgAQAAIQAwAgAAAQAgAwAAABMAIAEAACEAMAIAAAEAIAMAAAATACABAAAhADACAAABACAHBQAAmAMAIAwAAJkDACCOAQIAAAABoQEBAAAAAbABAQAAAAGxAQEAAAABsgEBAAAAAQESAAAlACAFjgECAAAAAaEBAQAAAAGwAQEAAAABsQEBAAAAAbIBAQAAAAEBEgAAJwAwARIAACcAMAcFAAD-AgAgDAAA_wIAII4BAgCOAgAhoQEBAIwCACGwAQEAmQIAIbEBAQCMAgAhsgEBAIwCACECAAAAAQAgEgAAKgAgBY4BAgCOAgAhoQEBAIwCACGwAQEAmQIAIbEBAQCMAgAhsgEBAIwCACECAAAAEwAgEgAALAAgAgAAABMAIBIAACwAIAMAAAABACAZAAAlACAaAAAqACABAAAAAQAgAQAAABMAIAYGAAD5AgAgHwAA-gIAICAAAP0CACAhAAD8AgAgIgAA-wIAILABAACGAgAgCIUBAADzAQAwhgEAADMAEIcBAADzAQAwjgECAMQBACGhAQEAxQEAIbABAQDcAQAhsQEBAMUBACGyAQEAxQEAIQMAAAATACABAAAyADAeAAAzACADAAAAEwAgAQAAIQAwAgAAAQAgAQAAAAUAIAEAAAAFACADAAAAAwAgAQAABAAwAgAABQAgAwAAAAMAIAEAAAQAMAIAAAUAIAMAAAADACABAAAEADACAAAFACAKAwAA9gIAIAgAAPcCACALAAD4AgAgjQEBAAAAAY4BAgAAAAGcAQIAAAABrQEBAAAAAa4BQAAAAAGvAQEAAAABsAEBAAAAAQESAAA7ACAHjQEBAAAAAY4BAgAAAAGcAQIAAAABrQEBAAAAAa4BQAAAAAGvAQEAAAABsAEBAAAAAQESAAA9ADABEgAAPQAwCgMAAOECACAIAADiAgAgCwAA4wIAII0BAQCMAgAhjgECAI4CACGcAQIAjgIAIa0BAQCZAgAhrgFAAOACACGvAQEAmQIAIbABAQCZAgAhAgAAAAUAIBIAAEAAIAeNAQEAjAIAIY4BAgCOAgAhnAECAI4CACGtAQEAmQIAIa4BQADgAgAhrwEBAJkCACGwAQEAmQIAIQIAAAADACASAABCACACAAAAAwAgEgAAQgAgAwAAAAUAIBkAADsAIBoAAEAAIAEAAAAFACABAAAAAwAgCQYAANsCACAfAADcAgAgIAAA3wIAICEAAN4CACAiAADdAgAgrQEAAIYCACCuAQAAhgIAIK8BAACGAgAgsAEAAIYCACAKhQEAAO8BADCGAQAASQAQhwEAAO8BADCNAQEAxQEAIY4BAgDEAQAhnAECAMQBACGtAQEA3AEAIa4BQADwAQAhrwEBANwBACGwAQEA3AEAIQMAAAADACABAABIADAeAABJACADAAAAAwAgAQAABAAwAgAABQAgBgUAAO4BACCFAQAA7QEAMIYBAABPABCHAQAA7QEAMIkBAQDkAQAhqwECAAAAAQEAAABMACABAAAATAAgBgUAAO4BACCFAQAA7QEAMIYBAABPABCHAQAA7QEAMIkBAQDkAQAhqwECAOcBACEBBQAA2gIAIAMAAABPACABAABQADACAABMACADAAAATwAgAQAAUAAwAgAATAAgAwAAAE8AIAEAAFAAMAIAAEwAIAMFAADZAgAgiQEBAAAAAasBAgAAAAEBEgAAVAAgAokBAQAAAAGrAQIAAAABARIAAFYAMAESAABWADADBQAAzAIAIIkBAQCMAgAhqwECAI4CACECAAAATAAgEgAAWQAgAokBAQCMAgAhqwECAI4CACECAAAATwAgEgAAWwAgAgAAAE8AIBIAAFsAIAMAAABMACAZAABUACAaAABZACABAAAATAAgAQAAAE8AIAUGAADHAgAgHwAAyAIAICAAAMsCACAhAADKAgAgIgAAyQIAIAWFAQAA7AEAMIYBAABiABCHAQAA7AEAMIkBAQDFAQAhqwECAMQBACEDAAAATwAgAQAAYQAwHgAAYgAgAwAAAE8AIAEAAFAAMAIAAEwAIAEAAAAJACABAAAACQAgAwAAAAcAIAEAAAgAMAIAAAkAIAMAAAAHACABAAAIADACAAAJACADAAAABwAgAQAACAAwAgAACQAgBgQAAMUCACAHAADGAgAgnAECAAAAAaoBAgAAAAGrAQIAAAABrAFAAAAAAQESAABqACAEnAECAAAAAaoBAgAAAAGrAQIAAAABrAFAAAAAAQESAABsADABEgAAbAAwBgQAAMMCACAHAADEAgAgnAECAI4CACGqAQIAjgIAIasBAgCOAgAhrAFAAKUCACECAAAACQAgEgAAbwAgBJwBAgCOAgAhqgECAI4CACGrAQIAjgIAIawBQAClAgAhAgAAAAcAIBIAAHEAIAIAAAAHACASAABxACADAAAACQAgGQAAagAgGgAAbwAgAQAAAAkAIAEAAAAHACAFBgAAvgIAIB8AAL8CACAgAADCAgAgIQAAwQIAICIAAMACACAHhQEAAOsBADCGAQAAeAAQhwEAAOsBADCcAQIAxAEAIaoBAgDEAQAhqwECAMQBACGsAUAA0wEAIQMAAAAHACABAAB3ADAeAAB4ACADAAAABwAgAQAACAAwAgAACQAgDgoAAOkBACALAADqAQAghQEAAOMBADCGAQAAFQAQhwEAAOMBADCIAQIAAAABiQEBAOQBACGbAQIAAAABoAEBAAAAAaEBAQDkAQAhowEAAOUBowEipAEgAOYBACGlAQIA5wEAIaYBAQDoAQAhAQAAAHsAIAEAAAB7ACAECgAAvAIAIAsAAL0CACCIAQAAhgIAIKYBAACGAgAgAwAAABUAIAEAAH4AMAIAAHsAIAMAAAAVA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_AQAghQEAAPwBADCGAQAADQAQhwEAAPwBADCaAQIA5wEAIZsBAgDnAQAhnAECAOcBACGdAUAA_QEAIZ8BAAD-AZ8BIgiPAUAAAAABkAFAAAAABJEBQAAAAASSAUAAAAABkwFAAAAAAZQBQAAAAAGVAUAAAAABlgFAANgBACEEjwEAAACfAQKQAQAAAJ8BCJEBAAAAnwEIlgEAANYBnwEiEAoAAOkBACALAADqAQAghQEAAOMBADCGAQAAFQAQhwEAAOMBADCIAQIA9gEAIYkBAQDkAQAhmwECAOcBACGgAQEA5AEAIaEBAQDkAQAhowEAAOUBowEipAEgAOYBACGlAQIA5wEAIaYBAQDoAQAhswEAABUAILQBAAAVACAPAwAAhQIAIAgAAO4BACALAADqAQAghQEAAIMCADCGAQAAAwAQhwEAAIMCADCNAQEA5AEAIY4BAgDnAQAhnAECAOcBACGtAQEA6AEAIa4BQACEAgAhrwEBAOgBACGwAQEA6AEAIbMBAAADACC0AQAAAwAgCQQAAIACACAHAACCAgAghQEAAIECADCGAQAABwAQhwEAAIECADCcAQIA5wEAIaoBAgDnAQAhqwECAOcBACGsAUAA_QEAIQgFAADuAQAghQEAAO0BADCGAQAATwAQhwEAAO0BADCJAQEA5AEAIasBAgDnAQAhswEAAE8AILQBAABPACANAwAAhQIAIAgAAO4BACALAADqAQAghQEAAIMCADCGAQAAAwAQhwEAAIMCADCNAQEA5AEAIY4BAgDnAQAhnAECAOcBACGtAQEA6AEAIa4BQACEAgAhrwEBAOgBACGwAQEA6AEAIQiPAUAAAAABkAFAAAAABZEBQAAAAAWSAUAAAAABkwFAAAAAAZQBQAAAAAGVAUAAAAABlgFAAPIBACEMBQAA-gEAIAwAAPsBACCFAQAA-QEAMIYBAAATABCHAQAA-QEAMI4BAgDnAQAhoQEBAOQBACGwAQEA6AEAIbEBAQDkAQAhsgEBAOQBACGzAQAAEwAgtAEAABMAIAAAAAAAAAG7AQEAAAABAbsBAAAAjQECBbsBAgAAAAG-AQIAAAABvwECAAAAAcABAgAAAAHBAQIAAAABBbsBAgAAAAG-AQIAAAABvwECAAAAAcABAgAAAAHBAQIAAAABBxkAAL4DACAaAADHAwAgtQEAAL8DACC2AQAAxgMAILcBAAATACC4AQAAEwAguQEAAAEAIAcZAACSAgAgGgAAlQIAILUBAACTAgAgtgEAAJQCACC3AQAAFQAguAEAABUAILkBAAB7ACAJCwAAqwIAIIkBAQAAAAGbAQIAAAABoAEBAAAAAaEBAQAAAAGjAQAAAKMBAqQBIAAAAAGlAQIAAAABpgEBAAAAAQIAAAB7ACAZAACSAgAgAwAAABUAIBkAAJICACAaAACWAgAgCwAAABUAIAsAAJoCACASAACWAgAgiQEBAIwCACGbAQIAjgIAIaABAQCMAgAhoQEBAIwCACGjAQAAlwKjASKkASAAmAIAIaUBAgCOAgAhpgEBAJkCACEJCwAAmgIAIIkBAQCMAgAhmwECAI4CACGgAQEAjAIAIaEBAQCMAgAhowEAAJcCowEipAEgAJgCACGlAQIAjgIAIaYBAQCZAgAhAbsBAAAAowECAbsBIAAAAAEBuwEBAAAAAQsZAACbAgAwGgAAoAIAMLUBAACcAgAwtgEAAJ0CADC3AQAAnwIAMLgBAACfAgAwuQEAAJ8CADC6AQAAngIAILsBAACfAgAwvAEAAKECADC9AQAAogIAMAUEAACqAgAgmgECAAAAAZwBAgAAAAGdAUAAAAABnwEAAACfAQICAAAADwAgGQAAqQIAIAMAAAAPACAZAACpAgAgGgAApwIAIAESAADFAwAwCgQAAIACACAJAAD_AQAghQEAAPwBADCGAQAADQAQhwEAAPwBADCaAQIAAAABmwECAOcBACGcAQIA5wEAIZ0BQAD9AQAhnwEAAP4BnwEiAgAAAA8AIBIAAKcCACACAAAAowIAIBIAAKQCACAIhQEAAKICADCGAQAAowIAEIcBAACiAgAwmgECAOcBACGbAQIA5wEAIZwBAgDnAQAhnQFAAP0BACGfAQAA_gGfASIIhQEAAKICADCGAQAAowIAEIcBAACiAgAwmgECAOcBACGbAQIA5wEAIZwBAgDnAQAhnQFAAP0BACGfAQAA_gGfASIEmgECAI4CACGcAQIAjgIAIZ0BQAClAgAhnwEAAKYCnwEiAbsBQAAAAAEBuwEAAACfAQIFBAAAqAIAIJoBAgCOAgAhnAECAI4CACGdAUAApQIAIZ8BAACmAp8BIgUZAADAAwAgGgAAwwMAILUBAADBAwAgtgEAAMIDACC5AQAABQAgBQQAAKoCACCaAQIAAAABnAECAAAAAZ0BQAAAAAGfAQAAAJ8BAgMZAADAAwAgtQEAAMEDACC5AQAABQAgBBkAAJsCADC1AQAAnAIAMLkBAACfAgAwugEAAJ4CACADGQAAvgMAILUBAAC_AwAguQEAAAEAIAMZAACSAgAgtQEAAJMCACC5AQAAewAgAAAAAAAFGQAAuQMAIBoAALwDACC1AQAAugMAILYBAAC7AwAguQEAAHsAIAMZAAC5AwAgtQEAALoDACC5AQAAewAgAAAAAAAHGQAAtAMAIBoAALcDACC1AQAAtQMAILYBAAC2AwAgtwEAABEAILgBAAARACC5AQAAHAAgAxkAALQDACC1AQAAtQMAILkBAAAcACADAwAAnAMAIAkAAJ0DACCOAQAAhgIAIAAAAAAAAAUZAACsAwAgGgAAsgMAILUBAACtAwAgtgEAALEDACC5AQAABQAgBRkAAKoDACAaAACvAwAgtQEAAKsDACC2AQAArgMAILkBAABMACADGQAArAMAILUBAACtAwAguQEAAAUAIAMZAACqAwAgtQEAAKsDACC5AQAATAAgAAAAAAALGQAAzQIAMBoAANICADC1AQAAzgIAMLYBAADPAgAwtwEAANECADC4AQAA0QIAMLkBAADRAgAwugEAANACACC7AQAA0QIAMLwBAADTAgAwvQEAANQCADAEBAAAxQIAIJwBAgAAAAGqAQIAAAABrAFAAAAAAQIAAAAJACAZAADYAgAgAwAAAAkAIBkAANgCACAaAADXAgAgARIAAKkDADAJBAAAgAIAIAcAAIICACCFAQAAgQIAMIYBAAAHABCHAQAAgQIAMJwBAgDnAQAhqgECAAAAAasBAgDnAQAhrAFAAP0BACECAAAACQAgEgAA1wIAIAIAAADVAgAgEgAA1gIAIAeFAQAA1AIAMIYBAADVAgAQhwEAANQCADCcAQIA5wEAIaoBAgDnAQAhqwECAOcBACGsAUAA_QEAIQeFAQAA1AIAMIYBAADVAgAQhwEAANQCADCcAQIA5wEAIaoBAgDnAQAhqwECAOcBACGsAUAA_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_AgAgEgAAqAMAII4BAgCOAgAhoQEBAIwCACGwAQEAmQIAIbEBAQCMAgAhsgEBAIwCACEGDAAA_wIAII4BAgCOAgAhoQEBAIwCACGwAQEAmQIAIbEBAQCMAgAhsgEBAIwCACEDnAECAAAAAaoBAgAAAAGsAUAAAAABAokBAQAAAAGrAQIAAAABAgAAAEwAIBkAAKoDACAJAwAA9gIAIAsAAPgCACCNAQEAAAABjgECAAAAAZwBAgAAAAGtAQEAAAABrgFAAAAAAa8BAQAAAAGwAQEAAAABAgAAAAUAIBkAAKwDACADAAAATwAgGQAAqgMAIBoAALADACAEAAAATwAgEgAAsAMAIIkBAQCMAgAhqwECAI4CACECiQEBAIwCACGrAQIAjgIAIQMAAAADACAZAACsAwAgGgAAswMAIAsAAAADACADAADhAgAgCwAA4wIAIBIAALMDACCNAQEAjAIAIY4BAgCOAgAhnAECAI4CACGtAQEAmQIAIa4BQADgAgAhrwEBAJkCACGwAQEAmQIAIQkDAADhAgAgCwAA4wIAII0BAQCMAgAhjgECAI4CACGcAQIAjgIAIa0BAQCZAgAhrgFAAOACACGvAQEAmQIAIbABAQCZAgAhBwMAAKwCACCIAQIAAAABiQEBAAAAAYoBAQAAAAGLAQEAAAABjQEAAACNAQKOAQIAAAABAgAAABwAIBkAALQDACADAAAAEQAgGQAAtAMAIBoAALgDACAJAAAAEQAgAwAAkAIAIBIAALgDACCIAQIAjgIAIYkBAQCMAgAhigEBAIwCACGLAQEAjAIAIY0BAACNAo0BIo4BAgCPAgAhBwMAAJACACCIAQIAjgIAIYkBAQCMAgAhigEBAIwCACGLAQEAjAIAIY0BAACNAo0BIo4BAgCPAgAhCgoAALsCACCIAQIAAAABiQEBAAAAAZsBAgAAAAGgAQEAAAABoQEBAAAAAaMBAAAAowECpAEgAAAAAaUBAgAAAAGmAQEAAAABAgAAAHsAIBkAALkDACADAAAAFQAgGQAAuQMAIBoAAL0DACAMAAAAFQAgCgAAugIAIBIAAL0DACCIAQIAjwIAIYkBAQCMAgAhmwECAI4CACGgAQEAjAIAIaEBAQCMAgAhowEAAJcCowEipAEgAJgCACGlAQIAjgIAIaYBAQCZAgAhCgoAALoCACCIAQIAjwIAIYkBAQCMAgAhmwECAI4CACGgAQEAjAIAIaEBAQCMAgAhowEAAJcCowEipAEgAJgCACGlAQIAjgIAIaYBAQCZAgAhBgUAAJgDACCOAQIAAAABoQEBAAAAAbABAQAAAAGxAQEAAAABsgEBAAAAAQIAAAABACAZAAC-AwAgCQMAAPYCACAIAAD3AgAgjQEBAAAAAY4BAgAAAAGcAQIAAAABrQEBAAAAAa4BQAAAAAGvAQEAAAABsAEBAAAAAQIAAAAFACAZAADAAwAgAwAAAAMAIBkAAMADACAaAADEAwAgCwAAAAMAIAMAAOECACAIAADiAgAgEgAAxAMAII0BAQCMAgAhjgECAI4CACGcAQIAjgIAIa0BAQCZAgAhrgFAAOACACGvAQEAmQIAIbABAQCZAgAhCQMAAOECACAIAADiAgAgjQEBAIwCACGOAQIAjgIAIZwBAgCOAgAhrQEBAJkCACGuAUAA4AIAIa8BAQCZAgAhsAEBAJkCACEEmgECAAAAAZwBAgAAAAGdAUAAAAABnwEAAACfAQIDAAAAEwAgGQAAvgMAIBoAAMgDACAIAAAAEwAgBQAA_gIAIBIAAMgDACCOAQIAjgIAIaEBAQCMAgAhsAEBAJkCACGxAQEAjAIAIbIBAQCMAgAhBgUAAP4CACCOAQIAjgIAIaEBAQCMAgAhsAEBAJkCACGxAQEAjAIAIbIBAQCMAgAhAwUGAgYACwwdCAQDAAEGAAoICgMLEAYCBAACBwAEAgULAwYABQEFDAACBAACCQAHAwYACQoSCAsXBgIDFAEJFgcBCxgAAggZAAsaAAIFHgAMHwAAAAAFBgAQHwARIAASIQATIgAUAAAAAAAFBgAQHwARIAASIQATIgAUAQMAAQEDAAEFBgAZHwAaIAAbIQAcIgAdAAAAAAAFBgAZHwAaIAAbIQAcIgAdAAAFBgAiHwAjIAAkIQAlIgAmAAAAAAAFBgAiHwAjIAAkIQAlIgAmAgQAAgcABAIEAAIHAAQFBgArHwAsIAAtIQAuIgAvAAAAAAAFBgArHwAsIAAtIQAuIgAvAQqHAQgBCo0BCAUGADQfADUgADYhADciADgAAAAAAAUGADQfADUgADYhADciADgCBAACCQAHAgQAAgkABwUGAD0fAD4gAD8hAEAiAEEAAAAAAAUGAD0fAD4gAD8hAEAiAEEBA7UBAQEDuwEBBQYARh8ARyAASCEASSIASgAAAAAABQYARh8ARyAASCEASSIASg0CAQ4gAQ8iARAjAREkARMmARQoDBUpDRYrARctDBguDhsvARwwAR0xDCM0DyQ1FSU2AiY3Aic4Aig5Aik6Aio8Ais-DCw_Fi1BAi5DDC9EFzBFAjFGAjJHDDNKGDRLHjVNBDZOBDdRBDhSBDlTBDpVBDtXDDxYHz1aBD5cDD9dIEBeBEFfBEJgDENjIURkJ0VlA0ZmA0dnA0hoA0lpA0prA0ttDExuKE1wA05yDE9zKVB0A1F1A1J2DFN5KlR6MFV8B1Z9B1d_B1iAAQdZgQEHWoMBB1uFAQxchgExXYkBB16LAQxfjAEyYI4BB2GPAQdikAEMY5MBM2SUATlllQEGZpYBBmeXAQZomAEGaZkBBmqbAQZrnQEMbJ4BOm2gAQZuogEMb6MBO3CkAQZxpQEGcqYBDHOpATx0qgFCdasBCHasAQh3rQEIeK4BCHmvAQh6sQEIe7MBDHy0AUN9twEIfrkBDH-6AUSAAbwBCIEBvQEIggG-AQyDAcEBRYQBwgFL"
}

async function decodeBase64AsWasm(wasmBase64: string): Promise<WebAssembly.Module> {
  const { Buffer } = await import('node:buffer')
  const wasmArray = Buffer.from(wasmBase64, 'base64')
  return new WebAssembly.Module(wasmArray)
}

config.compilerWasm = {
  getRuntime: async () => await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.mjs"),

  getQueryCompilerWasmModule: async () => {
    const { wasm } = await import("@prisma/client/runtime/query_compiler_fast_bg.postgresql.wasm-base64.mjs")
    return await decodeBase64AsWasm(wasm)
  },

  importName: "./query_compiler_fast_bg.js"
}



export type LogOptions<ClientOptions extends Prisma.PrismaClientOptions> =
  'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never

export interface PrismaClientConstructor {
       
                     
     
                                             
             
        
                                      
                                                                            
       
                                       
                                                             
        
     
                                                       
     

  new <
    Options extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
    LogOpts extends LogOptions<Options> = LogOptions<Options>,
    OmitOpts extends Prisma.PrismaClientOptions['omit'] = Options extends { omit: infer U } ? U : Prisma.PrismaClientOptions['omit'],
    ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs
  >(options: Prisma.PrismaClientConstructorArgs<Options>): PrismaClient<LogOpts, OmitOpts, ExtArgs>
}

   
                   
   
                                           
           
      
                                    
                                                                          
     
                                     
                                                           
      
   
                                                     
   

export interface PrismaClient<
  in LogOpts extends Prisma.LogLevel = never,
  in out OmitOpts extends Prisma.PrismaClientOptions['omit'] = Prisma.PrismaClientOptions['omit'],
  in out ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

  $on<V extends LogOpts>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): PrismaClient;

     
                              
     
  $connect(): runtime.Types.Utils.JsPromise<void>;

     
                                 
     
  $disconnect(): runtime.Types.Utils.JsPromise<void>;

   
                                                                           
             
        
                                                                                                               
        
    
                                                            
     
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

     
                                                                  
                                                      
             
        
                                                                                                                          
        
    
                                                            
     
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

     
                                                                 
             
        
                                                                                                              
        
    
                                                            
     
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

     
                                                        
                                                      
             
        
                                                                                                                        
        
    
                                                            
     
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


     
                                                                                                                        
             
        
                                                             
                                                        
                                                     
                                                       
       
        
     
                                                                                                
     
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): runtime.Types.Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => runtime.Types.Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): runtime.Types.Utils.JsPromise<R>

  $extends: runtime.Types.Extensions.ExtendsHook<"extends", Prisma.TypeMapCb<OmitOpts>, ExtArgs, runtime.Types.Utils.Call<Prisma.TypeMapCb<OmitOpts>, {
    extArgs: ExtArgs
  }>>

         
                                                                                 
                    
           
                                        
                                                              
         
      
  get instituicao(): Prisma.InstituicaoDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                       
                    
           
                                   
                                                    
         
      
  get animal(): Prisma.AnimalDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                       
                    
           
                                   
                                                    
         
      
  get vacina(): Prisma.VacinaDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                                   
                    
           
                                         
                                                                
         
      
  get animalVacina(): Prisma.AnimalVacinaDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                           
                    
           
                                     
                                                        
         
      
  get adotante(): Prisma.AdotanteDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                     
                    
           
                                   
                                                   
         
      
  get match(): Prisma.MatchDelegate<ExtArgs, { omit: OmitOpts }>;

     
                                                                         
                    
           
                                    
                                                      
         
      
  get usuario(): Prisma.UsuarioDelegate<ExtArgs, { omit: OmitOpts }>;
}

export function getPrismaClientClass(): PrismaClientConstructor {
  return runtime.getPrismaClient(config) as unknown as PrismaClientConstructor
}
