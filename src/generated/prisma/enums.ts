
                                                                     
                    
                                        
               
  
                                                           
 
                                      
  

export const TipoUsuario = {
  ADMIN: 'ADMIN',
  INSTITUICAO: 'INSTITUICAO',
  ADOTANTE: 'ADOTANTE'
} as const

export type TipoUsuario = (typeof TipoUsuario)[keyof typeof TipoUsuario]


export const TipoResidencia = {
  CASA: 'CASA',
  APARTAMENTO: 'APARTAMENTO',
  CHACARA: 'CHACARA',
  OUTRO: 'OUTRO'
} as const

export type TipoResidencia = (typeof TipoResidencia)[keyof typeof TipoResidencia]


export const StatusMatch = {
  PENDENTE: 'PENDENTE',
  EM_ANDAMENTO: 'EM_ANDAMENTO',
  APROVADO: 'APROVADO',
  CANCELADO: 'CANCELADO'
} as const

export type StatusMatch = (typeof StatusMatch)[keyof typeof StatusMatch]
