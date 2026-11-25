
                                                                     
                    
                                        
               
  
                                                               
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
                
   
   
export type UsuarioModel = runtime.Types.Result.DefaultSelection<Prisma.$UsuarioPayload>

export type AggregateUsuario = {
  _count: UsuarioCountAggregateOutputType | null
  _avg: UsuarioAvgAggregateOutputType | null
  _sum: UsuarioSumAggregateOutputType | null
  _min: UsuarioMinAggregateOutputType | null
  _max: UsuarioMaxAggregateOutputType | null
}

export type UsuarioAvgAggregateOutputType = {
  id_usuario: number | null
  id_instituicao: number | null
}

export type UsuarioSumAggregateOutputType = {
  id_usuario: number | null
  id_instituicao: number | null
}

export type UsuarioMinAggregateOutputType = {
  id_usuario: number | null
  nome: string | null
  email: string | null
  senha: string | null
  tipo: $Enums.TipoUsuario | null
  id_instituicao: number | null
}

export type UsuarioMaxAggregateOutputType = {
  id_usuario: number | null
  nome: string | null
  email: string | null
  senha: string | null
  tipo: $Enums.TipoUsuario | null
  id_instituicao: number | null
}

export type UsuarioCountAggregateOutputType = {
  id_usuario: number
  nome: number
  email: number
  senha: number
  tipo: number
  id_instituicao: number
  _all: number
}


export type UsuarioAvgAggregateInputType = {
  id_usuario?: true
  id_instituicao?: true
}

export type UsuarioSumAggregateInputType = {
  id_usuario?: true
  id_instituicao?: true
}

export type UsuarioMinAggregateInputType = {
  id_usuario?: true
  nome?: true
  email?: true
  senha?: true
  tipo?: true
  id_instituicao?: true
}

export type UsuarioMaxAggregateInputType = {
  id_usuario?: true
  nome?: true
  email?: true
  senha?: true
  tipo?: true
  id_instituicao?: true
}

export type UsuarioCountAggregateInputType = {
  id_usuario?: true
  nome?: true
  email?: true
  senha?: true
  tipo?: true
  id_instituicao?: true
  _all?: true
}

export type UsuarioAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                       
     
  where?: Prisma.UsuarioWhereInput
     
                                                                                              
     
                                              
     
  orderBy?: Prisma.UsuarioOrderByWithRelationInput | Prisma.UsuarioOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.UsuarioWhereUniqueInput
     
                                                                                                    
     
                                                        
     
  take?: number
     
                                                                                                    
     
                                 
     
  skip?: number
     
                                                                                                       
     
                            
     
  _count?: true | UsuarioCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: UsuarioAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: UsuarioSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: UsuarioMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: UsuarioMaxAggregateInputType
}

export type GetUsuarioAggregateType<T extends UsuarioAggregateArgs> = {
      [P in keyof T & keyof AggregateUsuario]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateUsuario[P]>
    : Prisma.GetScalarType<T[P], AggregateUsuario[P]>
}




export type UsuarioGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.UsuarioWhereInput
  orderBy?: Prisma.UsuarioOrderByWithAggregationInput | Prisma.UsuarioOrderByWithAggregationInput[]
  by: Prisma.UsuarioScalarFieldEnum[] | Prisma.UsuarioScalarFieldEnum
  having?: Prisma.UsuarioScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: UsuarioCountAggregateInputType | true
  _avg?: UsuarioAvgAggregateInputType
  _sum?: UsuarioSumAggregateInputType
  _min?: UsuarioMinAggregateInputType
  _max?: UsuarioMaxAggregateInputType
}

export type UsuarioGroupByOutputType = {
  id_usuario: number
  nome: string
  email: string
  senha: string
  tipo: $Enums.TipoUsuario
  id_instituicao: number | null
  _count: UsuarioCountAggregateOutputType | null
  _avg: UsuarioAvgAggregateOutputType | null
  _sum: UsuarioSumAggregateOutputType | null
  _min: UsuarioMinAggregateOutputType | null
  _max: UsuarioMaxAggregateOutputType | null
}

export type GetUsuarioGroupByPayload<T extends UsuarioGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<UsuarioGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof UsuarioGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], UsuarioGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], UsuarioGroupByOutputType[P]>
      }
    >
  >



export type UsuarioWhereInput = {
  AND?: Prisma.UsuarioWhereInput | Prisma.UsuarioWhereInput[]
  OR?: Prisma.UsuarioWhereInput[]
  NOT?: Prisma.UsuarioWhereInput | Prisma.UsuarioWhereInput[]
  id_usuario?: Prisma.IntFilter<"Usuario"> | number
  nome?: Prisma.StringFilter<"Usuario"> | string
  email?: Prisma.StringFilter<"Usuario"> | string
  senha?: Prisma.StringFilter<"Usuario"> | string
  tipo?: Prisma.EnumTipoUsuarioFilter<"Usuario"> | $Enums.TipoUsuario
  id_instituicao?: Prisma.IntNullableFilter<"Usuario"> | number | null
  instituicao?: Prisma.XOR<Prisma.InstituicaoNullableScalarRelationFilter, Prisma.InstituicaoWhereInput> | null
  adotante?: Prisma.XOR<Prisma.AdotanteNullableScalarRelationFilter, Prisma.AdotanteWhereInput> | null
}

export type UsuarioOrderByWithRelationInput = {
  id_usuario?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  email?: Prisma.SortOrder
  senha?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrderInput | Prisma.SortOrder
  instituicao?: Prisma.InstituicaoOrderByWithRelationInput
  adotante?: Prisma.AdotanteOrderByWithRelationInput
}

export type UsuarioWhereUniqueInput = Prisma.AtLeast<{
  id_usuario?: number
  email?: string
  AND?: Prisma.UsuarioWhereInput | Prisma.UsuarioWhereInput[]
  OR?: Prisma.UsuarioWhereInput[]
  NOT?: Prisma.UsuarioWhereInput | Prisma.UsuarioWhereInput[]
  nome?: Prisma.StringFilter<"Usuario"> | string
  senha?: Prisma.StringFilter<"Usuario"> | string
  tipo?: Prisma.EnumTipoUsuarioFilter<"Usuario"> | $Enums.TipoUsuario
  id_instituicao?: Prisma.IntNullableFilter<"Usuario"> | number | null
  instituicao?: Prisma.XOR<Prisma.InstituicaoNullableScalarRelationFilter, Prisma.InstituicaoWhereInput> | null
  adotante?: Prisma.XOR<Prisma.AdotanteNullableScalarRelationFilter, Prisma.AdotanteWhereInput> | null
}, "id_usuario" | "email">

export type UsuarioOrderByWithAggregationInput = {
  id_usuario?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  email?: Prisma.SortOrder
  senha?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrderInput | Prisma.SortOrder
  _count?: Prisma.UsuarioCountOrderByAggregateInput
  _avg?: Prisma.UsuarioAvgOrderByAggregateInput
  _max?: Prisma.UsuarioMaxOrderByAggregateInput
  _min?: Prisma.UsuarioMinOrderByAggregateInput
  _sum?: Prisma.UsuarioSumOrderByAggregateInput
}

export type UsuarioScalarWhereWithAggregatesInput = {
  AND?: Prisma.UsuarioScalarWhereWithAggregatesInput | Prisma.UsuarioScalarWhereWithAggregatesInput[]
  OR?: Prisma.UsuarioScalarWhereWithAggregatesInput[]
  NOT?: Prisma.UsuarioScalarWhereWithAggregatesInput | Prisma.UsuarioScalarWhereWithAggregatesInput[]
  id_usuario?: Prisma.IntWithAggregatesFilter<"Usuario"> | number
  nome?: Prisma.StringWithAggregatesFilter<"Usuario"> | string
  email?: Prisma.StringWithAggregatesFilter<"Usuario"> | string
  senha?: Prisma.StringWithAggregatesFilter<"Usuario"> | string
  tipo?: Prisma.EnumTipoUsuarioWithAggregatesFilter<"Usuario"> | $Enums.TipoUsuario
  id_instituicao?: Prisma.IntNullableWithAggregatesFilter<"Usuario"> | number | null
}

export type UsuarioCreateInput = {
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  instituicao?: Prisma.InstituicaoCreateNestedOneWithoutUsuariosInput
  adotante?: Prisma.AdotanteCreateNestedOneWithoutUsuarioInput
}

export type UsuarioUncheckedCreateInput = {
  id_usuario?: number
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  id_instituicao?: number | null
  adotante?: Prisma.AdotanteUncheckedCreateNestedOneWithoutUsuarioInput
}

export type UsuarioUpdateInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  instituicao?: Prisma.InstituicaoUpdateOneWithoutUsuariosNestedInput
  adotante?: Prisma.AdotanteUpdateOneWithoutUsuarioNestedInput
}

export type UsuarioUncheckedUpdateInput = {
  id_usuario?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  id_instituicao?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
  adotante?: Prisma.AdotanteUncheckedUpdateOneWithoutUsuarioNestedInput
}

export type UsuarioCreateManyInput = {
  id_usuario?: number
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  id_instituicao?: number | null
}

export type UsuarioUpdateManyMutationInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
}

export type UsuarioUncheckedUpdateManyInput = {
  id_usuario?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  id_instituicao?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
}

export type UsuarioListRelationFilter = {
  every?: Prisma.UsuarioWhereInput
  some?: Prisma.UsuarioWhereInput
  none?: Prisma.UsuarioWhereInput
}

export type UsuarioOrderByRelationAggregateInput = {
  _count?: Prisma.SortOrder
}

export type UsuarioNullableScalarRelationFilter = {
  is?: Prisma.UsuarioWhereInput | null
  isNot?: Prisma.UsuarioWhereInput | null
}

export type UsuarioCountOrderByAggregateInput = {
  id_usuario?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  email?: Prisma.SortOrder
  senha?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type UsuarioAvgOrderByAggregateInput = {
  id_usuario?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type UsuarioMaxOrderByAggregateInput = {
  id_usuario?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  email?: Prisma.SortOrder
  senha?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type UsuarioMinOrderByAggregateInput = {
  id_usuario?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  email?: Prisma.SortOrder
  senha?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type UsuarioSumOrderByAggregateInput = {
  id_usuario?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type UsuarioCreateNestedManyWithoutInstituicaoInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput> | Prisma.UsuarioCreateWithoutInstituicaoInput[] | Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput | Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput[]
  createMany?: Prisma.UsuarioCreateManyInstituicaoInputEnvelope
  connect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
}

export type UsuarioUncheckedCreateNestedManyWithoutInstituicaoInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput> | Prisma.UsuarioCreateWithoutInstituicaoInput[] | Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput | Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput[]
  createMany?: Prisma.UsuarioCreateManyInstituicaoInputEnvelope
  connect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
}

export type UsuarioUpdateManyWithoutInstituicaoNestedInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput> | Prisma.UsuarioCreateWithoutInstituicaoInput[] | Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput | Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput[]
  upsert?: Prisma.UsuarioUpsertWithWhereUniqueWithoutInstituicaoInput | Prisma.UsuarioUpsertWithWhereUniqueWithoutInstituicaoInput[]
  createMany?: Prisma.UsuarioCreateManyInstituicaoInputEnvelope
  set?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  disconnect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  delete?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  connect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  update?: Prisma.UsuarioUpdateWithWhereUniqueWithoutInstituicaoInput | Prisma.UsuarioUpdateWithWhereUniqueWithoutInstituicaoInput[]
  updateMany?: Prisma.UsuarioUpdateManyWithWhereWithoutInstituicaoInput | Prisma.UsuarioUpdateManyWithWhereWithoutInstituicaoInput[]
  deleteMany?: Prisma.UsuarioScalarWhereInput | Prisma.UsuarioScalarWhereInput[]
}

export type UsuarioUncheckedUpdateManyWithoutInstituicaoNestedInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput> | Prisma.UsuarioCreateWithoutInstituicaoInput[] | Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput | Prisma.UsuarioCreateOrConnectWithoutInstituicaoInput[]
  upsert?: Prisma.UsuarioUpsertWithWhereUniqueWithoutInstituicaoInput | Prisma.UsuarioUpsertWithWhereUniqueWithoutInstituicaoInput[]
  createMany?: Prisma.UsuarioCreateManyInstituicaoInputEnvelope
  set?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  disconnect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  delete?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  connect?: Prisma.UsuarioWhereUniqueInput | Prisma.UsuarioWhereUniqueInput[]
  update?: Prisma.UsuarioUpdateWithWhereUniqueWithoutInstituicaoInput | Prisma.UsuarioUpdateWithWhereUniqueWithoutInstituicaoInput[]
  updateMany?: Prisma.UsuarioUpdateManyWithWhereWithoutInstituicaoInput | Prisma.UsuarioUpdateManyWithWhereWithoutInstituicaoInput[]
  deleteMany?: Prisma.UsuarioScalarWhereInput | Prisma.UsuarioScalarWhereInput[]
}

export type UsuarioCreateNestedOneWithoutAdotanteInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutAdotanteInput, Prisma.UsuarioUncheckedCreateWithoutAdotanteInput>
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutAdotanteInput
  connect?: Prisma.UsuarioWhereUniqueInput
}

export type UsuarioUpdateOneWithoutAdotanteNestedInput = {
  create?: Prisma.XOR<Prisma.UsuarioCreateWithoutAdotanteInput, Prisma.UsuarioUncheckedCreateWithoutAdotanteInput>
  connectOrCreate?: Prisma.UsuarioCreateOrConnectWithoutAdotanteInput
  upsert?: Prisma.UsuarioUpsertWithoutAdotanteInput
  disconnect?: Prisma.UsuarioWhereInput | boolean
  delete?: Prisma.UsuarioWhereInput | boolean
  connect?: Prisma.UsuarioWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.UsuarioUpdateToOneWithWhereWithoutAdotanteInput, Prisma.UsuarioUpdateWithoutAdotanteInput>, Prisma.UsuarioUncheckedUpdateWithoutAdotanteInput>
}

export type EnumTipoUsuarioFieldUpdateOperationsInput = {
  set?: $Enums.TipoUsuario
}

export type UsuarioCreateWithoutInstituicaoInput = {
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  adotante?: Prisma.AdotanteCreateNestedOneWithoutUsuarioInput
}

export type UsuarioUncheckedCreateWithoutInstituicaoInput = {
  id_usuario?: number
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  adotante?: Prisma.AdotanteUncheckedCreateNestedOneWithoutUsuarioInput
}

export type UsuarioCreateOrConnectWithoutInstituicaoInput = {
  where: Prisma.UsuarioWhereUniqueInput
  create: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput>
}

export type UsuarioCreateManyInstituicaoInputEnvelope = {
  data: Prisma.UsuarioCreateManyInstituicaoInput | Prisma.UsuarioCreateManyInstituicaoInput[]
  skipDuplicates?: boolean
}

export type UsuarioUpsertWithWhereUniqueWithoutInstituicaoInput = {
  where: Prisma.UsuarioWhereUniqueInput
  update: Prisma.XOR<Prisma.UsuarioUpdateWithoutInstituicaoInput, Prisma.UsuarioUncheckedUpdateWithoutInstituicaoInput>
  create: Prisma.XOR<Prisma.UsuarioCreateWithoutInstituicaoInput, Prisma.UsuarioUncheckedCreateWithoutInstituicaoInput>
}

export type UsuarioUpdateWithWhereUniqueWithoutInstituicaoInput = {
  where: Prisma.UsuarioWhereUniqueInput
  data: Prisma.XOR<Prisma.UsuarioUpdateWithoutInstituicaoInput, Prisma.UsuarioUncheckedUpdateWithoutInstituicaoInput>
}

export type UsuarioUpdateManyWithWhereWithoutInstituicaoInput = {
  where: Prisma.UsuarioScalarWhereInput
  data: Prisma.XOR<Prisma.UsuarioUpdateManyMutationInput, Prisma.UsuarioUncheckedUpdateManyWithoutInstituicaoInput>
}

export type UsuarioScalarWhereInput = {
  AND?: Prisma.UsuarioScalarWhereInput | Prisma.UsuarioScalarWhereInput[]
  OR?: Prisma.UsuarioScalarWhereInput[]
  NOT?: Prisma.UsuarioScalarWhereInput | Prisma.UsuarioScalarWhereInput[]
  id_usuario?: Prisma.IntFilter<"Usuario"> | number
  nome?: Prisma.StringFilter<"Usuario"> | string
  email?: Prisma.StringFilter<"Usuario"> | string
  senha?: Prisma.StringFilter<"Usuario"> | string
  tipo?: Prisma.EnumTipoUsuarioFilter<"Usuario"> | $Enums.TipoUsuario
  id_instituicao?: Prisma.IntNullableFilter<"Usuario"> | number | null
}

export type UsuarioCreateWithoutAdotanteInput = {
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  instituicao?: Prisma.InstituicaoCreateNestedOneWithoutUsuariosInput
}

export type UsuarioUncheckedCreateWithoutAdotanteInput = {
  id_usuario?: number
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
  id_instituicao?: number | null
}

export type UsuarioCreateOrConnectWithoutAdotanteInput = {
  where: Prisma.UsuarioWhereUniqueInput
  create: Prisma.XOR<Prisma.UsuarioCreateWithoutAdotanteInput, Prisma.UsuarioUncheckedCreateWithoutAdotanteInput>
}

export type UsuarioUpsertWithoutAdotanteInput = {
  update: Prisma.XOR<Prisma.UsuarioUpdateWithoutAdotanteInput, Prisma.UsuarioUncheckedUpdateWithoutAdotanteInput>
  create: Prisma.XOR<Prisma.UsuarioCreateWithoutAdotanteInput, Prisma.UsuarioUncheckedCreateWithoutAdotanteInput>
  where?: Prisma.UsuarioWhereInput
}

export type UsuarioUpdateToOneWithWhereWithoutAdotanteInput = {
  where?: Prisma.UsuarioWhereInput
  data: Prisma.XOR<Prisma.UsuarioUpdateWithoutAdotanteInput, Prisma.UsuarioUncheckedUpdateWithoutAdotanteInput>
}

export type UsuarioUpdateWithoutAdotanteInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  instituicao?: Prisma.InstituicaoUpdateOneWithoutUsuariosNestedInput
}

export type UsuarioUncheckedUpdateWithoutAdotanteInput = {
  id_usuario?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  id_instituicao?: Prisma.NullableIntFieldUpdateOperationsInput | number | null
}

export type UsuarioCreateManyInstituicaoInput = {
  id_usuario?: number
  nome: string
  email: string
  senha: string
  tipo?: $Enums.TipoUsuario
}

export type UsuarioUpdateWithoutInstituicaoInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  adotante?: Prisma.AdotanteUpdateOneWithoutUsuarioNestedInput
}

export type UsuarioUncheckedUpdateWithoutInstituicaoInput = {
  id_usuario?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
  adotante?: Prisma.AdotanteUncheckedUpdateOneWithoutUsuarioNestedInput
}

export type UsuarioUncheckedUpdateManyWithoutInstituicaoInput = {
  id_usuario?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  email?: Prisma.StringFieldUpdateOperationsInput | string
  senha?: Prisma.StringFieldUpdateOperationsInput | string
  tipo?: Prisma.EnumTipoUsuarioFieldUpdateOperationsInput | $Enums.TipoUsuario
}



export type UsuarioSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_usuario?: boolean
  nome?: boolean
  email?: boolean
  senha?: boolean
  tipo?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
  adotante?: boolean | Prisma.Usuario$adotanteArgs<ExtArgs>
}, ExtArgs["result"]["usuario"]>

export type UsuarioSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_usuario?: boolean
  nome?: boolean
  email?: boolean
  senha?: boolean
  tipo?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
}, ExtArgs["result"]["usuario"]>

export type UsuarioSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_usuario?: boolean
  nome?: boolean
  email?: boolean
  senha?: boolean
  tipo?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
}, ExtArgs["result"]["usuario"]>

export type UsuarioSelectScalar = {
  id_usuario?: boolean
  nome?: boolean
  email?: boolean
  senha?: boolean
  tipo?: boolean
  id_instituicao?: boolean
}

export type UsuarioOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_usuario" | "nome" | "email" | "senha" | "tipo" | "id_instituicao", ExtArgs["result"]["usuario"]>
export type UsuarioInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
  adotante?: boolean | Prisma.Usuario$adotanteArgs<ExtArgs>
}
export type UsuarioIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
}
export type UsuarioIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.Usuario$instituicaoArgs<ExtArgs>
}

export type $UsuarioPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Usuario"
  objects: {
    instituicao: Prisma.$InstituicaoPayload<ExtArgs> | null
    adotante: Prisma.$AdotantePayload<ExtArgs> | null
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_usuario: number
    nome: string
    email: string
    senha: string
    tipo: $Enums.TipoUsuario
    id_instituicao: number | null
  }, ExtArgs["result"]["usuario"]>
  composites: {}
}

export type UsuarioGetPayload<S extends boolean | null | undefined | UsuarioDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$UsuarioPayload, S>

export type UsuarioCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<UsuarioFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: UsuarioCountAggregateInputType | true
  }

export interface UsuarioDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Usuario'], meta: { name: 'Usuario' } }
     
                                                      
                                                                      
             
                       
                                                      
               
                                   
        
       
     
  findUnique<T extends UsuarioFindUniqueArgs>(args: Prisma.SelectSubset<T, UsuarioFindUniqueArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                         
                              
                                                                             
             
                       
                                                             
               
                                   
        
       
     
  findUniqueOrThrow<T extends UsuarioFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, UsuarioFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                    
                                                                              
                                                     
                                                                     
             
                       
                                                     
               
                                   
        
       
     
  findFirst<T extends UsuarioFindFirstArgs>(args?: Prisma.SelectSubset<T, UsuarioFindFirstArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                      
                                                                               
                                                                              
                                                     
                                                                            
             
                       
                                                            
               
                                   
        
       
     
  findFirstOrThrow<T extends UsuarioFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, UsuarioFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                        
                                                                              
                                                     
                                                                                            
             
                        
                                                     
     
                             
                                                                 
     
                                    
                                                                                                      
     
     
  findMany<T extends UsuarioFindManyArgs>(args?: Prisma.SelectSubset<T, UsuarioFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                      
                                                                     
             
                          
                                                  
              
                                        
        
       
     
     
  create<T extends UsuarioCreateArgs>(args: Prisma.SelectSubset<T, UsuarioCreateArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                          
                                                                             
             
                            
                                                      
              
                                 
        
       
         
     
  createMany<T extends UsuarioCreateManyArgs>(args?: Prisma.SelectSubset<T, UsuarioCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                     
                                                                                      
             
                            
                                                               
              
                                 
        
       
     
                                                             
                                                                                 
                                    
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends UsuarioCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, UsuarioCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                      
                                                                       
             
                          
                                                  
               
                                            
        
       
     
     
  delete<T extends UsuarioDeleteArgs>(args: Prisma.SelectSubset<T, UsuarioDeleteArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                        
                                                                       
             
                          
                                                  
               
                                   
         
              
                                 
        
       
     
     
  update<T extends UsuarioUpdateArgs>(args: Prisma.SelectSubset<T, UsuarioUpdateArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                  
                                                                                  
             
                             
                                                        
               
                                   
        
       
     
     
  deleteMany<T extends UsuarioDeleteManyArgs>(args?: Prisma.SelectSubset<T, UsuarioDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                  
                                                                              
                                                     
                                                                                
             
                            
                                                      
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends UsuarioUpdateManyArgs>(args: Prisma.SelectSubset<T, UsuarioUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                               
                                                                                      
             
                            
                                                               
               
                                   
         
              
                                 
        
       
     
                                                                     
                                                                                 
                                    
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends UsuarioUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, UsuarioUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                  
                                                                               
             
                                  
                                                  
                
                                        
         
                
                                                 
         
               
                                                            
        
       
     
  upsert<T extends UsuarioUpsertArgs>(args: Prisma.SelectSubset<T, UsuarioUpsertArgs<ExtArgs>>): Prisma.Prisma__UsuarioClient<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                  
                                                                              
                                                     
                                                                            
             
                                    
                                               
               
                                                            
        
       
     
  count<T extends UsuarioCountArgs>(
    args?: Prisma.Subset<T, UsuarioCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], UsuarioCountAggregateOutputType>
      : number
  >

     
                                                                
                                                                              
                                                     
                                                                                                               
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends UsuarioAggregateArgs>(args: Prisma.Subset<T, UsuarioAggregateArgs>): Prisma.PrismaPromise<GetUsuarioAggregateType<T>>

     
                      
                                                                              
                                                     
                                                           
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends UsuarioGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: UsuarioGroupByArgs['orderBy'] }
      : { orderBy?: UsuarioGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, UsuarioGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetUsuarioGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                              
   
readonly fields: UsuarioFieldRefs;
}

   
                                                                
                                        
                                                              
                                                        
   
export interface Prisma__UsuarioClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  instituicao<T extends Prisma.Usuario$instituicaoArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Usuario$instituicaoArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
  adotante<T extends Prisma.Usuario$adotanteArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Usuario$adotanteArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                              
   
export interface UsuarioFieldRefs {
  readonly id_usuario: Prisma.FieldRef<"Usuario", 'Int'>
  readonly nome: Prisma.FieldRef<"Usuario", 'String'>
  readonly email: Prisma.FieldRef<"Usuario", 'String'>
  readonly senha: Prisma.FieldRef<"Usuario", 'String'>
  readonly tipo: Prisma.FieldRef<"Usuario", 'TipoUsuario'>
  readonly id_instituicao: Prisma.FieldRef<"Usuario", 'Int'>
}
    

                    
   
                     
   
export type UsuarioFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                    
     
  where: Prisma.UsuarioWhereUniqueInput
}

   
                            
   
export type UsuarioFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                    
     
  where: Prisma.UsuarioWhereUniqueInput
}

   
                    
   
export type UsuarioFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                    
     
  where?: Prisma.UsuarioWhereInput
     
                                                                                              
     
                                              
     
  orderBy?: Prisma.UsuarioOrderByWithRelationInput | Prisma.UsuarioOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                  
     
  cursor?: Prisma.UsuarioWhereUniqueInput
     
                                                                                                    
     
                                                        
     
  take?: number
     
                                                                                                    
     
                                 
     
  skip?: number
     
                                                                                                
     
                                               
     
  distinct?: Prisma.UsuarioScalarFieldEnum | Prisma.UsuarioScalarFieldEnum[]
}

   
                           
   
export type UsuarioFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                    
     
  where?: Prisma.UsuarioWhereInput
     
                                                                                              
     
                                              
     
  orderBy?: Prisma.UsuarioOrderByWithRelationInput | Prisma.UsuarioOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                  
     
  cursor?: Prisma.UsuarioWhereUniqueInput
     
                                                                                                    
     
                                                        
     
  take?: number
     
                                                                                                    
     
                                 
     
  skip?: number
     
                                                                                                
     
                                               
     
  distinct?: Prisma.UsuarioScalarFieldEnum | Prisma.UsuarioScalarFieldEnum[]
}

   
                   
   
export type UsuarioFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                     
     
  where?: Prisma.UsuarioWhereInput
     
                                                                                              
     
                                              
     
  orderBy?: Prisma.UsuarioOrderByWithRelationInput | Prisma.UsuarioOrderByWithRelationInput[]
     
                                                                                                                        
     
                                            
     
  cursor?: Prisma.UsuarioWhereUniqueInput
     
                                                                                                    
     
                                                        
     
  take?: number
     
                                                                                                    
     
                                 
     
  skip?: number
     
                                                                                                
     
                                               
     
  distinct?: Prisma.UsuarioScalarFieldEnum | Prisma.UsuarioScalarFieldEnum[]
}

   
                 
   
export type UsuarioCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                         
     
  data: Prisma.XOR<Prisma.UsuarioCreateInput, Prisma.UsuarioUncheckedCreateInput>
}

   
                     
   
export type UsuarioCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                           
     
  data: Prisma.UsuarioCreateManyInput | Prisma.UsuarioCreateManyInput[]
  skipDuplicates?: boolean
}

   
                              
   
export type UsuarioCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelectCreateManyAndReturn<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                           
     
  data: Prisma.UsuarioCreateManyInput | Prisma.UsuarioCreateManyInput[]
  skipDuplicates?: boolean
     
                                                 
     
  include?: Prisma.UsuarioIncludeCreateManyAndReturn<ExtArgs> | null
}

   
                 
   
export type UsuarioUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                         
     
  data: Prisma.XOR<Prisma.UsuarioUpdateInput, Prisma.UsuarioUncheckedUpdateInput>
     
                                     
     
  where: Prisma.UsuarioWhereUniqueInput
}

   
                     
   
export type UsuarioUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                      
     
  data: Prisma.XOR<Prisma.UsuarioUpdateManyMutationInput, Prisma.UsuarioUncheckedUpdateManyInput>
     
                                    
     
  where?: Prisma.UsuarioWhereInput
     
                                       
     
  limit?: number
}

   
                              
   
export type UsuarioUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelectUpdateManyAndReturn<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                      
     
  data: Prisma.XOR<Prisma.UsuarioUpdateManyMutationInput, Prisma.UsuarioUncheckedUpdateManyInput>
     
                                    
     
  where?: Prisma.UsuarioWhereInput
     
                                       
     
  limit?: number
     
                                                 
     
  include?: Prisma.UsuarioIncludeUpdateManyAndReturn<ExtArgs> | null
}

   
                 
   
export type UsuarioUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                                                      
     
  where: Prisma.UsuarioWhereUniqueInput
     
                                                                                                          
     
  create: Prisma.XOR<Prisma.UsuarioCreateInput, Prisma.UsuarioUncheckedCreateInput>
     
                                                                                                
     
  update: Prisma.XOR<Prisma.UsuarioUpdateInput, Prisma.UsuarioUncheckedUpdateInput>
}

   
                 
   
export type UsuarioDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
     
                                    
     
  where: Prisma.UsuarioWhereUniqueInput
}

   
                     
   
export type UsuarioDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                    
     
  where?: Prisma.UsuarioWhereInput
     
                                       
     
  limit?: number
}

   
                      
   
export type Usuario$instituicaoArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
  where?: Prisma.InstituicaoWhereInput
}

   
                   
   
export type Usuario$adotanteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                      
     
  select?: Prisma.AdotanteSelect<ExtArgs> | null
     
                                           
     
  omit?: Prisma.AdotanteOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AdotanteInclude<ExtArgs> | null
  where?: Prisma.AdotanteWhereInput
}

   
                         
   
export type UsuarioDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
  select?: Prisma.UsuarioSelect<ExtArgs> | null
     
                                          
     
  omit?: Prisma.UsuarioOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.UsuarioInclude<ExtArgs> | null
}
