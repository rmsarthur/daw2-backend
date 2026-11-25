
                                                                     
                    
                                        
               
  
                                                               
  
                                                                   
  
                                                                                                   
                                                                                              
  
                                                                                                     
                                        
   

import * as runtime from "@prisma/client/runtime/index-browser"

export type * from '../models.js'
export type * from './prismaNamespace.js'

export const Decimal = runtime.Decimal


export const NullTypes = {
  DbNull: runtime.NullTypes.DbNull as (new (secret: never) => typeof runtime.DbNull),
  JsonNull: runtime.NullTypes.JsonNull as (new (secret: never) => typeof runtime.JsonNull),
  AnyNull: runtime.NullTypes.AnyNull as (new (secret: never) => typeof runtime.AnyNull),
}
   
                                                                                       
  
                                                                                                                                           
   
export const DbNull = runtime.DbNull

   
                                                                                       
  
                                                                                                                                           
   
export const JsonNull = runtime.JsonNull

   
                                                                                  
  
                                                                                                                                           
   
export const AnyNull = runtime.AnyNull


export const ModelName = {
  Instituicao: 'Instituicao',
  Animal: 'Animal',
  Vacina: 'Vacina',
  AnimalVacina: 'AnimalVacina',
  Adotante: 'Adotante',
  Match: 'Match',
  Usuario: 'Usuario'
} as const

export type ModelName = (typeof ModelName)[keyof typeof ModelName]

  
        
   

export const TransactionIsolationLevel = runtime.makeStrictEnum({
  ReadUncommitted: 'ReadUncommitted',
  ReadCommitted: 'ReadCommitted',
  RepeatableRead: 'RepeatableRead',
  Serializable: 'Serializable'
} as const)

export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


export const InstituicaoScalarFieldEnum = {
  id_instituicao: 'id_instituicao',
  cnpj: 'cnpj',
  razao_social: 'razao_social',
  endereco: 'endereco',
  foto: 'foto'
} as const

export type InstituicaoScalarFieldEnum = (typeof InstituicaoScalarFieldEnum)[keyof typeof InstituicaoScalarFieldEnum]


export const AnimalScalarFieldEnum = {
  id_animal: 'id_animal',
  raca: 'raca',
  tipo: 'tipo',
  data_nascimento: 'data_nascimento',
  detalhes: 'detalhes',
  foto: 'foto',
  id_instituicao: 'id_instituicao'
} as const

export type AnimalScalarFieldEnum = (typeof AnimalScalarFieldEnum)[keyof typeof AnimalScalarFieldEnum]


export const VacinaScalarFieldEnum = {
  id_vacina: 'id_vacina',
  nome: 'nome'
} as const

export type VacinaScalarFieldEnum = (typeof VacinaScalarFieldEnum)[keyof typeof VacinaScalarFieldEnum]


export const AnimalVacinaScalarFieldEnum = {
  id_animal_vacina: 'id_animal_vacina',
  id_animal: 'id_animal',
  id_vacina: 'id_vacina',
  data_aplicacao: 'data_aplicacao'
} as const

export type AnimalVacinaScalarFieldEnum = (typeof AnimalVacinaScalarFieldEnum)[keyof typeof AnimalVacinaScalarFieldEnum]


export const AdotanteScalarFieldEnum = {
  id_adotante: 'id_adotante',
  cpf: 'cpf',
  nome: 'nome',
  endereco: 'endereco',
  tipo_residencia: 'tipo_residencia',
  possui_animais: 'possui_animais',
  quantidade_animais: 'quantidade_animais',
  tipos_animais: 'tipos_animais',
  id_usuario: 'id_usuario'
} as const

export type AdotanteScalarFieldEnum = (typeof AdotanteScalarFieldEnum)[keyof typeof AdotanteScalarFieldEnum]


export const MatchScalarFieldEnum = {
  id_match: 'id_match',
  id_adotante: 'id_adotante',
  id_animal: 'id_animal',
  data_pedido: 'data_pedido',
  status: 'status'
} as const

export type MatchScalarFieldEnum = (typeof MatchScalarFieldEnum)[keyof typeof MatchScalarFieldEnum]


export const UsuarioScalarFieldEnum = {
  id_usuario: 'id_usuario',
  nome: 'nome',
  email: 'email',
  senha: 'senha',
  tipo: 'tipo',
  id_instituicao: 'id_instituicao'
} as const

export type UsuarioScalarFieldEnum = (typeof UsuarioScalarFieldEnum)[keyof typeof UsuarioScalarFieldEnum]


export const SortOrder = {
  asc: 'asc',
  desc: 'desc'
} as const

export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


export const QueryMode = {
  default: 'default',
  insensitive: 'insensitive'
} as const

export type QueryMode = (typeof QueryMode)[keyof typeof QueryMode]


export const NullsOrder = {
  first: 'first',
  last: 'last'
} as const

export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]

