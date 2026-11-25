
                                                                     
                    
                                        
               
  
                                                                
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
                 
   
   
export type AdotanteModel = runtime.Types.Result.DefaultSelection<Prisma.$AdotantePayload>

export type AggregateAdotante = {
  _count: AdotanteCountAggregateOutputType | null
  _avg: AdotanteAvgAggregateOutputType | null
  _sum: AdotanteSumAggregateOutputType | null
  _min: AdotanteMinAggregateOutputType | null
  _max: AdotanteMaxAggregateOutputType | null
}

export type AdotanteAvgAggregateOutputType = {
  id_adotante: number | null
  quantidade_animais: number | null
  id_usuario: number | null
}

export type AdotanteSumAggregateOutputType = {
  id_adotante: number | null
  quantidade_animais: number | null
  id_usuario: number | null
}

export type AdotanteMinAggregateOutputType = {
  id_adotante: number | null
  cpf: string | null
  nome: string | null
  endereco: string | null
  tipo_residencia: $Enums.TipoResidencia | null
  possui_animais: boolean | null
  quantidade_animais: number | null
  tipos_animais: string | null
  id_usuario: number | null
}

export type AdotanteMaxAggregateOutputType = {
  id_adotante: number | null
  cpf: string | null
  nome: string | null
  endereco: string | null
  tipo_residencia: $Enums.TipoResidencia | null
  possui_animais: boolean | null
  quantidade_animais: number | null
  tipos_animais: string | null
  id_usuario: number | null
}

export type AdotanteCountAggregateOutputType = {
  id_adotante: number
  cpf: number
  nome: number
  endereco: number
  tipo_residencia: number
  possui_animais: number
  quantidade_animais: number
  tipos_animais: number
  id_usuario: number
  _all: number
}


export type AdotanteAvgAggregateInputType = {
  id_adotante?: true
  quantidade_animais?: true
  id_usuario?: true
}

export type AdotanteSumAggregateInputType = {
  id_adotante?: true
  quantidade_animais?: true
  id_usuario?: true
}

export type AdotanteMinAggregateInputType = {
  id_adotante?: true
  cpf?: true
  nome?: true
  endereco?: true
  tipo_residencia?: true
  possui_animais?: true
  quantidade_animais?: true
  tipos_animais?: true
  id_usuario?: true
}

export type AdotanteMaxAggregateInputType = {
  id_adotante?: true
  cpf?: true
  nome?: true
  endereco?: true
  tipo_residencia?: true
  possui_animais?: true
  quantidade_animais?: true
  tipos_animais?: true
  id_usuario?: true
}

export type AdotanteCountAggregateInputType = {
  id_adotante?: true
  cpf?: true
  nome?: true
  endereco?: true
  tipo_residencia?: true
  possui_animais?: true
  quantidade_animais?: true
  tipos_animais?: true
  id_usuario?: true
  _all?: true
}

export type AdotanteAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                        
     
  where?: Prisma.AdotanteWhereInput
     
                                                                                              
     
                                               
     
  orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.AdotanteWhereUniqueInput
     
                                                                                                    
     
                                                         
     
  take?: number
     
                                                                                                    
     
                                  
     
  skip?: number
     
                                                                                                       
     
                             
     
  _count?: true | AdotanteCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: AdotanteAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: AdotanteSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: AdotanteMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: AdotanteMaxAggregateInputType
}

export type GetAdotanteAggregateType<T extends AdotanteAggregateArgs> = {
      [P in keyof T & keyof AggregateAdotante]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateAdotante[P]>
    : Prisma.GetScalarType<T[P], AggregateAdotante[P]>
}




export type AdotanteGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AdotanteWhereInput
  orderBy?: Prisma.AdotanteOrderByWithAggregationInput | Prisma.AdotanteOrderByWithAggregationInput[]
  by: Prisma.AdotanteScalarFieldEnum[] | Prisma.AdotanteScalarFieldEnum
  having?: Prisma.AdotanteScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: AdotanteCountAggregateInputType | true
  _avg?: AdotanteAvgAggregateInputType
  _sum?: AdotanteSumAggregateInputType
  _min?: AdotanteMinAggregateInputType
  _max?: AdotanteMaxAggregateInputType
}

export type AdotanteGroupByOutputType = {
  id_adotante: number
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais: string | null
  id_usuario: number | null
  _count: AdotanteCountAggregateOutputType | null
  _avg: AdotanteAvgAggregateOutputType | null
  _sum: AdotanteSumAggregateOutputType | null
  _min: AdotanteMinAggregateOutputType | null
  _max: AdotanteMaxAggregateOutputType | null
}

export type GetAdotanteGroupByPayload<T extends AdotanteGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<AdotanteGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof AdotanteGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], AdotanteGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], AdotanteGroupByOutputType[P]>
      }
    >
  >



export type AdotanteWhereInput = {
  AND?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[]
  OR?: Prisma.AdotanteWhereInput[]
  NOT?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[]
  id_adotante?: Prisma.IntFilter<"Adotante"> | number
  cpf?: Prisma.StringFilter<"Adotante"> | string
  nome?: Prisma.StringFilter<"Adotante"> | string
  endereco?: Prisma.StringFilter<"Adotante"> | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFilter<"Adotante"> | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFilter<"Adotante"> | boolean
  quantidade_animais?: Prisma.IntFilter<"Adotante"> | number
  tipos_animais?: Prisma.StringNullableFilter<"Adotante"> | string | null
  id_usuario?: Prisma.IntNullableFilter<"Adotante"> | number | null
  usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null
  matches?: Prisma.MatchListRelationFilter
}

export type AdotanteOrderByWithRelationInput = {
  id_adotante?: Prisma.SortOrder
  cpf?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  tipo_residencia?: Prisma.SortOrder
  possui_animais?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  tipos_animais?: Prisma.SortOrderInput | Prisma.SortOrder
  id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder
  usuario?: Prisma.UsuarioOrderByWithRelationInput
  matches?: Prisma.MatchOrderByRelationAggregateInput
}

export type AdotanteWhereUniqueInput = Prisma.AtLeast<{
  id_adotante?: number
  cpf?: string
  id_usuario?: number
  AND?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[]
  OR?: Prisma.AdotanteWhereInput[]
  NOT?: Prisma.AdotanteWhereInput | Prisma.AdotanteWhereInput[]
  nome?: Prisma.StringFilter<"Adotante"> | string
  endereco?: Prisma.StringFilter<"Adotante"> | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFilter<"Adotante"> | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFilter<"Adotante"> | boolean
  quantidade_animais?: Prisma.IntFilter<"Adotante"> | number
  tipos_animais?: Prisma.StringNullableFilter<"Adotante"> | string | null
  usuario?: Prisma.XOR<Prisma.UsuarioNullableScalarRelationFilter, Prisma.UsuarioWhereInput> | null
  matches?: Prisma.MatchListRelationFilter
}, "id_adotante" | "cpf" | "id_usuario">

export type AdotanteOrderByWithAggregationInput = {
  id_adotante?: Prisma.SortOrder
  cpf?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  tipo_residencia?: Prisma.SortOrder
  possui_animais?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  tipos_animais?: Prisma.SortOrderInput | Prisma.SortOrder
  id_usuario?: Prisma.SortOrderInput | Prisma.SortOrder
  _count?: Prisma.AdotanteCountOrderByAggregateInput
  _avg?: Prisma.AdotanteAvgOrderByAggregateInput
  _max?: Prisma.AdotanteMaxOrderByAggregateInput
  _min?: Prisma.AdotanteMinOrderByAggregateInput
  _sum?: Prisma.AdotanteSumOrderByAggregateInput
}

export type AdotanteScalarWhereWithAggregatesInput = {
  AND?: Prisma.AdotanteScalarWhereWithAggregatesInput | Prisma.AdotanteScalarWhereWithAggregatesInput[]
  OR?: Prisma.AdotanteScalarWhereWithAggregatesInput[]
  NOT?: Prisma.AdotanteScalarWhereWithAggregatesInput | Prisma.AdotanteScalarWhereWithAggregatesInput[]
  id_adotante?: Prisma.IntWithAggregatesFilter<"Adotante"> | number
  cpf?: Prisma.StringWithAggregatesFilter<"Adotante"> | string
  nome?: Prisma.StringWithAggregatesFilter<"Adotante"> | string
  endereco?: Prisma.StringWithAggregatesFilter<"Adotante"> | string
  tipo_residencia?: Prisma.EnumTipoResidenciaWithAggregatesFilter<"Adotante"> | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolWithAggregatesFilter<"Adotante"> | boolean
  quantidade_animais?: Prisma.IntWithAggregatesFilter<"Adotante"> | number
  tipos_animais?: Prisma.StringNullableWithAggregatesFilter<"Adotante"> | string | null
  id_usuario?: Prisma.IntNullableWithAggregatesFilter<"Adotante"> | number | null
}

export type AdotanteCreateInput = {
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  usuario?: Prisma.UsuarioCreateNestedOneWithoutAdotanteInput
  matches?: Prisma.MatchCreateNestedManyWithoutAdotanteInput
}

export type AdotanteUncheckedCreateInput = {
  id_adotante?: number
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  id_usuario?: number | null
  matches?: Prisma.MatchUncheckedCreateNestedManyWithoutAdotanteInput
}

export type AdotanteUpdateInput = {
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  usuario?: Prisma.UsuarioUpdateOneWithoutAdotanteNestedInput
  matches?: Prisma.MatchUpdateManyWithoutAdotanteNestedInput
}

export type AdotanteUncheckedUpdateInput = {
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  matches?: Prisma.MatchUncheckedUpdateManyWithoutAdotanteNestedInput
}

export type AdotanteCreateManyInput = {
  id_adotante?: number
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  id_usuario?: number | null
}

export type AdotanteUpdateManyMutationInput = {
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}

export type AdotanteUncheckedUpdateManyInput = {
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
}

export type AdotanteCountOrderByAggregateInput = {
  id_adotante?: Prisma.SortOrder
  cpf?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  tipo_residencia?: Prisma.SortOrder
  possui_animais?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  tipos_animais?: Prisma.SortOrder
  id_usuario?: Prisma.SortOrder
}

export type AdotanteAvgOrderByAggregateInput = {
  id_adotante?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  id_usuario?: Prisma.SortOrder
}

export type AdotanteMaxOrderByAggregateInput = {
  id_adotante?: Prisma.SortOrder
  cpf?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  tipo_residencia?: Prisma.SortOrder
  possui_animais?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  tipos_animais?: Prisma.SortOrder
  id_usuario?: Prisma.SortOrder
}

export type AdotanteMinOrderByAggregateInput = {
  id_adotante?: Prisma.SortOrder
  cpf?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  tipo_residencia?: Prisma.SortOrder
  possui_animais?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  tipos_animais?: Prisma.SortOrder
  id_usuario?: Prisma.SortOrder
}

export type AdotanteSumOrderByAggregateInput = {
  id_adotante?: Prisma.SortOrder
  quantidade_animais?: Prisma.SortOrder
  id_usuario?: Prisma.SortOrder
}

export type AdotanteScalarRelationFilter = {
  is?: Prisma.AdotanteWhereInput
  isNot?: Prisma.AdotanteWhereInput
}

export type AdotanteNullableScalarRelationFilter = {
  is?: Prisma.AdotanteWhereInput | null
  isNot?: Prisma.AdotanteWhereInput | null
}

export type EnumTipoResidenciaFieldUpdateOperationsInput = {
  set?: $Enums.TipoResidencia
}

export type BoolFieldUpdateOperationsInput = {
  set?: boolean
}

export type NullableIntFieldUpdateOperationsInput = {
  set?: number | null
  increment?: number
  decrement?: number
  multiply?: number
  divide?: number
}

export type AdotanteCreateNestedOneWithoutMatchesInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutMatchesInput, Prisma.AdotanteUncheckedCreateWithoutMatchesInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutMatchesInput
  connect?: Prisma.AdotanteWhereUniqueInput
}

export type AdotanteUpdateOneRequiredWithoutMatchesNestedInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutMatchesInput, Prisma.AdotanteUncheckedCreateWithoutMatchesInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutMatchesInput
  upsert?: Prisma.AdotanteUpsertWithoutMatchesInput
  connect?: Prisma.AdotanteWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.AdotanteUpdateToOneWithWhereWithoutMatchesInput, Prisma.AdotanteUpdateWithoutMatchesInput>, Prisma.AdotanteUncheckedUpdateWithoutMatchesInput>
}

export type AdotanteCreateNestedOneWithoutUsuarioInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutUsuarioInput
  connect?: Prisma.AdotanteWhereUniqueInput
}

export type AdotanteUncheckedCreateNestedOneWithoutUsuarioInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutUsuarioInput
  connect?: Prisma.AdotanteWhereUniqueInput
}

export type AdotanteUpdateOneWithoutUsuarioNestedInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutUsuarioInput
  upsert?: Prisma.AdotanteUpsertWithoutUsuarioInput
  disconnect?: Prisma.AdotanteWhereInput | boolean
  delete?: Prisma.AdotanteWhereInput | boolean
  connect?: Prisma.AdotanteWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.AdotanteUpdateToOneWithWhereWithoutUsuarioInput, Prisma.AdotanteUpdateWithoutUsuarioInput>, Prisma.AdotanteUncheckedUpdateWithoutUsuarioInput>
}

export type AdotanteUncheckedUpdateOneWithoutUsuarioNestedInput = {
  create?: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
  connectOrCreate?: Prisma.AdotanteCreateOrConnectWithoutUsuarioInput
  upsert?: Prisma.AdotanteUpsertWithoutUsuarioInput
  disconnect?: Prisma.AdotanteWhereInput | boolean
  delete?: Prisma.AdotanteWhereInput | boolean
  connect?: Prisma.AdotanteWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.AdotanteUpdateToOneWithWhereWithoutUsuarioInput, Prisma.AdotanteUpdateWithoutUsuarioInput>, Prisma.AdotanteUncheckedUpdateWithoutUsuarioInput>
}

export type AdotanteCreateWithoutMatchesInput = {
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  usuario?: Prisma.UsuarioCreateNestedOneWithoutAdotanteInput
}

export type AdotanteUncheckedCreateWithoutMatchesInput = {
  id_adotante?: number
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  id_usuario?: number | null
}

export type AdotanteCreateOrConnectWithoutMatchesInput = {
  where: Prisma.AdotanteWhereUniqueInput
  create: Prisma.XOR<Prisma.AdotanteCreateWithoutMatchesInput, Prisma.AdotanteUncheckedCreateWithoutMatchesInput>
}

export type AdotanteUpsertWithoutMatchesInput = {
  update: Prisma.XOR<Prisma.AdotanteUpdateWithoutMatchesInput, Prisma.AdotanteUncheckedUpdateWithoutMatchesInput>
  create: Prisma.XOR<Prisma.AdotanteCreateWithoutMatchesInput, Prisma.AdotanteUncheckedCreateWithoutMatchesInput>
  where?: Prisma.AdotanteWhereInput
}

export type AdotanteUpdateToOneWithWhereWithoutMatchesInput = {
  where?: Prisma.AdotanteWhereInput
  data: Prisma.XOR<Prisma.AdotanteUpdateWithoutMatchesInput, Prisma.AdotanteUncheckedUpdateWithoutMatchesInput>
}

export type AdotanteUpdateWithoutMatchesInput = {
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  usuario?: Prisma.UsuarioUpdateOneWithoutAdotanteNestedInput
}

export type AdotanteUncheckedUpdateWithoutMatchesInput = {
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_usuario?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
}

export type AdotanteCreateWithoutUsuarioInput = {
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  matches?: Prisma.MatchCreateNestedManyWithoutAdotanteInput
}

export type AdotanteUncheckedCreateWithoutUsuarioInput = {
  id_adotante?: number
  cpf: string
  nome: string
  endereco: string
  tipo_residencia: $Enums.TipoResidencia
  possui_animais: boolean
  quantidade_animais: number
  tipos_animais?: string | null
  matches?: Prisma.MatchUncheckedCreateNestedManyWithoutAdotanteInput
}

export type AdotanteCreateOrConnectWithoutUsuarioInput = {
  where: Prisma.AdotanteWhereUniqueInput
  create: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
}

export type AdotanteUpsertWithoutUsuarioInput = {
  update: Prisma.XOR<Prisma.AdotanteUpdateWithoutUsuarioInput, Prisma.AdotanteUncheckedUpdateWithoutUsuarioInput>
  create: Prisma.XOR<Prisma.AdotanteCreateWithoutUsuarioInput, Prisma.AdotanteUncheckedCreateWithoutUsuarioInput>
  where?: Prisma.AdotanteWhereInput
}

export type AdotanteUpdateToOneWithWhereWithoutUsuarioInput = {
  where?: Prisma.AdotanteWhereInput
  data: Prisma.XOR<Prisma.AdotanteUpdateWithoutUsuarioInput, Prisma.AdotanteUncheckedUpdateWithoutUsuarioInput>
}

export type AdotanteUpdateWithoutUsuarioInput = {
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  matches?: Prisma.MatchUpdateManyWithoutAdotanteNestedInput
}

export type AdotanteUncheckedUpdateWithoutUsuarioInput = {
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  cpf?: Prisma.StringFieldUpdateOperationsInput | string
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  tipo_residencia?: Prisma.EnumTipoResidenciaFieldUpdateOperationsInput | $Enums.TipoResidencia
  possui_animais?: Prisma.BoolFieldUpdateOperationsInput | boolean
  quantidade_animais?: Prisma.IntFieldUpdateOperationsInput | number
  tipos_animais?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  matches?: Prisma.MatchUncheckedUpdateManyWithoutAdotanteNestedInput
}


   
                                     
   

export type AdotanteCountOutputType = {
  matches: number
}

export type AdotanteCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  matches?: boolean | AdotanteCountOutputTypeCountMatchesArgs
}

   
                                         
   
export type AdotanteCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                                     
     
  select?: Prisma.AdotanteCountOutputTypeSelect<ExtArgs> | null
}

   
                                         
   
export type AdotanteCountOutputTypeCountMatchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.MatchWhereInput
}


export type AdotanteSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_adotante?: boolean
  cpf?: boolean
  nome?: boolean
  endereco?: boolean
  tipo_residencia?: boolean
  possui_animais?: boolean
  quantidade_animais?: boolean
  tipos_animais?: boolean
  id_usuario?: boolean
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
  matches?: boolean | Prisma.Adotante$matchesArgs<ExtArgs>
  _count?: boolean | Prisma.AdotanteCountOutputTypeDefaultArgs<ExtArgs>
}, ExtArgs["result"]["adotante"]>

export type AdotanteSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_adotante?: boolean
  cpf?: boolean
  nome?: boolean
  endereco?: boolean
  tipo_residencia?: boolean
  possui_animais?: boolean
  quantidade_animais?: boolean
  tipos_animais?: boolean
  id_usuario?: boolean
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
}, ExtArgs["result"]["adotante"]>

export type AdotanteSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_adotante?: boolean
  cpf?: boolean
  nome?: boolean
  endereco?: boolean
  tipo_residencia?: boolean
  possui_animais?: boolean
  quantidade_animais?: boolean
  tipos_animais?: boolean
  id_usuario?: boolean
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
}, ExtArgs["result"]["adotante"]>

export type AdotanteSelectScalar = {
  id_adotante?: boolean
  cpf?: boolean
  nome?: boolean
  endereco?: boolean
  tipo_residencia?: boolean
  possui_animais?: boolean
  quantidade_animais?: boolean
  tipos_animais?: boolean
  id_usuario?: boolean
}

export type AdotanteOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_adotante" | "cpf" | "nome" | "endereco" | "tipo_residencia" | "possui_animais" | "quantidade_animais" | "tipos_animais" | "id_usuario", ExtArgs["result"]["adotante"]>
export type AdotanteInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
  matches?: boolean | Prisma.Adotante$matchesArgs<ExtArgs>
  _count?: boolean | Prisma.AdotanteCountOutputTypeDefaultArgs<ExtArgs>
}
export type AdotanteIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
}
export type AdotanteIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  usuario?: boolean | Prisma.Adotante$usuarioArgs<ExtArgs>
}

export type $AdotantePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Adotante"
  objects: {
    usuario: Prisma.$UsuarioPayload<ExtArgs> | null
    matches: Prisma.$MatchPayload<ExtArgs>[]
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_adotante: number
    cpf: string
    nome: string
    endereco: string
    tipo_residencia: $Enums.TipoResidencia
    possui_animais: boolean
    quantidade_animais: number
    tipos_animais: string | null
    id_usuario: number | null
  }, ExtArgs["result"]["adotante"]>
  composites: {}
}

export type AdotanteGetPayload<S extends boolean | null | undefined | AdotanteDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdotantePayload, S>

export type AdotanteCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<AdotanteFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdotanteCountAggregateInputType | true
  }

export interface AdotanteDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Adotante'], meta: { name: 'Adotante' } }
     
                                                       
                                                                        
             
                        
                                                        
               
                                   
        
       
     
  findUnique<T extends AdotanteFindUniqueArgs>(args: Prisma.SelectSubset<T, AdotanteFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                          
                              
                                                                               
             
                        
                                                               
               
                                   
        
       
     
  findUniqueOrThrow<T extends AdotanteFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdotanteFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                     
                                                                              
                                                     
                                                                       
             
                        
                                                       
               
                                   
        
       
     
  findFirst<T extends AdotanteFindFirstArgs>(args?: Prisma.SelectSubset<T, AdotanteFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                       
                                                                               
                                                                              
                                                     
                                                                              
             
                        
                                                              
               
                                   
        
       
     
  findFirstOrThrow<T extends AdotanteFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdotanteFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                         
                                                                              
                                                     
                                                                                             
             
                         
                                                       
     
                              
                                                                   
     
                                     
                                                                                                          
     
     
  findMany<T extends AdotanteFindManyArgs>(args?: Prisma.SelectSubset<T, AdotanteFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                       
                                                                       
             
                           
                                                    
              
                                         
        
       
     
     
  create<T extends AdotanteCreateArgs>(args: Prisma.SelectSubset<T, AdotanteCreateArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                           
                                                                               
             
                             
                                                        
              
                                 
        
       
         
     
  createMany<T extends AdotanteCreateManyArgs>(args?: Prisma.SelectSubset<T, AdotanteCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                      
                                                                                        
             
                             
                                                                 
              
                                 
        
       
     
                                                               
                                                                                    
                                     
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends AdotanteCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AdotanteCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                       
                                                                         
             
                           
                                                    
               
                                             
        
       
     
     
  delete<T extends AdotanteDeleteArgs>(args: Prisma.SelectSubset<T, AdotanteDeleteArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                         
                                                                         
             
                           
                                                    
               
                                   
         
              
                                 
        
       
     
     
  update<T extends AdotanteUpdateArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                   
                                                                                    
             
                              
                                                         
               
                                   
        
       
     
     
  deleteMany<T extends AdotanteDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdotanteDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                   
                                                                              
                                                     
                                                                                 
             
                             
                                                        
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends AdotanteUpdateManyArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                                
                                                                                        
             
                             
                                                                 
               
                                   
         
              
                                 
        
       
     
                                                                       
                                                                                    
                                     
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends AdotanteUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AdotanteUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                   
                                                                                 
             
                                   
                                                    
                
                                         
         
                
                                                 
         
               
                                                             
        
       
     
  upsert<T extends AdotanteUpsertArgs>(args: Prisma.SelectSubset<T, AdotanteUpsertArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                   
                                                                              
                                                     
                                                                              
             
                                     
                                                
               
                                                             
        
       
     
  count<T extends AdotanteCountArgs>(
    args?: Prisma.Subset<T, AdotanteCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], AdotanteCountAggregateOutputType>
      : number
  >

     
                                                                 
                                                                              
                                                     
                                                                                                                
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends AdotanteAggregateArgs>(args: Prisma.Subset<T, AdotanteAggregateArgs>): Prisma.PrismaPromise<GetAdotanteAggregateType<T>>

     
                       
                                                                              
                                                     
                                                            
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends AdotanteGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: AdotanteGroupByArgs['orderBy'] }
      : { orderBy?: AdotanteGroupByArgs['orderBy'] },
    OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>,
    ByFields extends Prisma.MaybeTupleToUnion<T['by']>,
    ByValid extends Prisma.Has<ByFields, OrderFields>,
    HavingFields extends Prisma.GetHavingFields<T['having']>,
    HavingValid extends Prisma.Has<ByFields, HavingFields>,
    ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False,
    InputErrors extends ByEmpty extends Prisma.True
    ? `Error: "by" must not be empty.`
    : HavingValid extends Prisma.False
    ? {
        [P in HavingFields]: P extends ByFields
          ? never
          : P extends string
          ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
          : [
              Error,
              'Field ',
              P,
              ` in "having" needs to be provided in "by"`,
            ]
      }[HavingFields]
    : 'take' extends Prisma.Keys<T>
    ? 'orderBy' extends Prisma.Keys<T>
      ? ByValid extends Prisma.True
        ? {}
        : {
            [P in OrderFields]: P extends ByFields
              ? never
              : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
          }[OrderFields]
      : 'Error: If you provide "take", you also need to provide "orderBy"'
    : 'skip' extends Prisma.Keys<T>
    ? 'orderBy' extends Prisma.Keys<T>
      ? ByValid extends Prisma.True
        ? {}
        : {
            [P in OrderFields]: P extends ByFields
              ? never
              : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
          }[OrderFields]
      : 'Error: If you provide "skip", you also need to provide "orderBy"'
    : ByValid extends Prisma.True
    ? {}
    : {
        [P in OrderFields]: P extends ByFields
          ? never
          : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
      }[OrderFields]
  >(args: Prisma.SubsetIntersection<T, AdotanteGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdotanteGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                               
   
readonly fields: AdotanteFieldRefs;
}

   
                                                                 
                                        
                                                              
                                                        
   
export interface Prisma__AdotanteClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  usuario<T extends Prisma.Adotante$usuarioArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Adotante$usuarioArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
  matches<T extends Prisma.Adotante$matchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Adotante$matchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                               
   
export interface AdotanteFieldRefs {
  readonly id_adotante: Prisma.FieldRef<"Adotante", 'Int'>
  readonly cpf: Prisma.FieldRef<"Adotante", 'String'>
  readonly nome: Prisma.FieldRef<"Adotante", 'String'>
  readonly endereco: Prisma.FieldRef<"Adotante", 'String'>
  readonly tipo_residencia: Prisma.FieldRef<"Adotante", 'TipoResidencia'>
  readonly possui_animais: Prisma.FieldRef<"Adotante", 'Boolean'>
  readonly quantidade_animais: Prisma.FieldRef<"Adotante", 'Int'>
  readonly tipos_animais: Prisma.FieldRef<"Adotante", 'String'>
  readonly id_usuario: Prisma.FieldRef<"Adotante", 'Int'>
}
    

                    
   
                      
   
export type AdotanteFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                     
     
  where: Prisma.AdotanteWhereUniqueInput
}

   
                             
   
export type AdotanteFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                     
     
  where: Prisma.AdotanteWhereUniqueInput
}

   
                     
   
export type AdotanteFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                     
     
  where?: Prisma.AdotanteWhereInput
     
                                                                                              
     
                                               
     
  orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                   
     
  cursor?: Prisma.AdotanteWhereUniqueInput
     
                                                                                                    
     
                                                         
     
  take?: number
     
                                                                                                    
     
                                  
     
  skip?: number
     
                                                                                                
     
                                                
     
  distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[]
}

   
                            
   
export type AdotanteFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                     
     
  where?: Prisma.AdotanteWhereInput
     
                                                                                              
     
                                               
     
  orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                   
     
  cursor?: Prisma.AdotanteWhereUniqueInput
     
                                                                                                    
     
                                                         
     
  take?: number
     
                                                                                                    
     
                                  
     
  skip?: number
     
                                                                                                
     
                                                
     
  distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[]
}

   
                    
   
export type AdotanteFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                      
     
  where?: Prisma.AdotanteWhereInput
     
                                                                                              
     
                                               
     
  orderBy?: Prisma.AdotanteOrderByWithRelationInput | Prisma.AdotanteOrderByWithRelationInput[]
     
                                                                                                                        
     
                                             
     
  cursor?: Prisma.AdotanteWhereUniqueInput
     
                                                                                                    
     
                                                         
     
  take?: number
     
                                                                                                    
     
                                  
     
  skip?: number
     
                                                                                                
     
                                                
     
  distinct?: Prisma.AdotanteScalarFieldEnum | Prisma.AdotanteScalarFieldEnum[]
}

   
                  
   
export type AdotanteCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                          
     
  data: Prisma.XOR<Prisma.AdotanteCreateInput, Prisma.AdotanteUncheckedCreateInput>
}

   
                      
   
export type AdotanteCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                            
     
  data: Prisma.AdotanteCreateManyInput | Prisma.AdotanteCreateManyInput[]
  skipDuplicates?: boolean
}

   
                               
   
export type AdotanteCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelectCreateManyAndReturn<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                            
     
  data: Prisma.AdotanteCreateManyInput | Prisma.AdotanteCreateManyInput[]
  skipDuplicates?: boolean
     
                                                 
     
  include?: Prisma.AdotanteIncludeCreateManyAndReturn<ExtArgs> | null
}

   
                  
   
export type AdotanteUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                          
     
  data: Prisma.XOR<Prisma.AdotanteUpdateInput, Prisma.AdotanteUncheckedUpdateInput>
     
                                      
     
  where: Prisma.AdotanteWhereUniqueInput
}

   
                      
   
export type AdotanteUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                       
     
  data: Prisma.XOR<Prisma.AdotanteUpdateManyMutationInput, Prisma.AdotanteUncheckedUpdateManyInput>
     
                                     
     
  where?: Prisma.AdotanteWhereInput
     
                                        
     
  limit?: number
}

   
                               
   
export type AdotanteUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelectUpdateManyAndReturn<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                       
     
  data: Prisma.XOR<Prisma.AdotanteUpdateManyMutationInput, Prisma.AdotanteUncheckedUpdateManyInput>
     
                                     
     
  where?: Prisma.AdotanteWhereInput
     
                                        
     
  limit?: number
     
                                                 
     
  include?: Prisma.AdotanteIncludeUpdateManyAndReturn<ExtArgs> | null
}

   
                  
   
export type AdotanteUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                                                       
     
  where: Prisma.AdotanteWhereUniqueInput
     
                                                                                                            
     
  create: Prisma.XOR<Prisma.AdotanteCreateInput, Prisma.AdotanteUncheckedCreateInput>
     
                                                                                                 
     
  update: Prisma.XOR<Prisma.AdotanteUpdateInput, Prisma.AdotanteUncheckedUpdateInput>
}

   
                  
   
export type AdotanteDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
     
                                     
     
  where: Prisma.AdotanteWhereUniqueInput
}

   
                      
   
export type AdotanteDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                     
     
  where?: Prisma.AdotanteWhereInput
     
                                        
     
  limit?: number
}

   
                   
   
export type Adotante$usuarioArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
  where?: Prisma.UsuarioWhereInput
}

   
                   
   
export type Adotante$matchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
  where?: Prisma.MatchWhereInput
  orderBy?: Prisma.MatchOrderByWithRelationInput | Prisma.MatchOrderByWithRelationInput[]
  cursor?: Prisma.MatchWhereUniqueInput
  take?: number
  skip?: number
  distinct?: Prisma.MatchScalarFieldEnum | Prisma.MatchScalarFieldEnum[]
}

   
                          
   
export type AdotanteDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
}
