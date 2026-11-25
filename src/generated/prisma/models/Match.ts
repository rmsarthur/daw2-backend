
                                                                     
                    
                                        
               
  
                                                             
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
              
   
   
export type MatchModel = runtime.Types.Result.DefaultSelection<Prisma.$MatchPayload>

export type AggregateMatch = {
  _count: MatchCountAggregateOutputType | null
  _avg: MatchAvgAggregateOutputType | null
  _sum: MatchSumAggregateOutputType | null
  _min: MatchMinAggregateOutputType | null
  _max: MatchMaxAggregateOutputType | null
}

export type MatchAvgAggregateOutputType = {
  id_match: number | null
  id_adotante: number | null
  id_animal: number | null
}

export type MatchSumAggregateOutputType = {
  id_match: number | null
  id_adotante: number | null
  id_animal: number | null
}

export type MatchMinAggregateOutputType = {
  id_match: number | null
  id_adotante: number | null
  id_animal: number | null
  data_pedido: Date | null
  status: $Enums.StatusMatch | null
}

export type MatchMaxAggregateOutputType = {
  id_match: number | null
  id_adotante: number | null
  id_animal: number | null
  data_pedido: Date | null
  status: $Enums.StatusMatch | null
}

export type MatchCountAggregateOutputType = {
  id_match: number
  id_adotante: number
  id_animal: number
  data_pedido: number
  status: number
  _all: number
}


export type MatchAvgAggregateInputType = {
  id_match?: true
  id_adotante?: true
  id_animal?: true
}

export type MatchSumAggregateInputType = {
  id_match?: true
  id_adotante?: true
  id_animal?: true
}

export type MatchMinAggregateInputType = {
  id_match?: true
  id_adotante?: true
  id_animal?: true
  data_pedido?: true
  status?: true
}

export type MatchMaxAggregateInputType = {
  id_match?: true
  id_adotante?: true
  id_animal?: true
  data_pedido?: true
  status?: true
}

export type MatchCountAggregateInputType = {
  id_match?: true
  id_adotante?: true
  id_animal?: true
  data_pedido?: true
  status?: true
  _all?: true
}

export type MatchAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                     
     
  where?: Prisma.MatchWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.MatchOrderByWithRelationInput | Prisma.MatchOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.MatchWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                       
     
                           
     
  _count?: true | MatchCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: MatchAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: MatchSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: MatchMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: MatchMaxAggregateInputType
}

export type GetMatchAggregateType<T extends MatchAggregateArgs> = {
      [P in keyof T & keyof AggregateMatch]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateMatch[P]>
    : Prisma.GetScalarType<T[P], AggregateMatch[P]>
}




export type MatchGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.MatchWhereInput
  orderBy?: Prisma.MatchOrderByWithAggregationInput | Prisma.MatchOrderByWithAggregationInput[]
  by: Prisma.MatchScalarFieldEnum[] | Prisma.MatchScalarFieldEnum
  having?: Prisma.MatchScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: MatchCountAggregateInputType | true
  _avg?: MatchAvgAggregateInputType
  _sum?: MatchSumAggregateInputType
  _min?: MatchMinAggregateInputType
  _max?: MatchMaxAggregateInputType
}

export type MatchGroupByOutputType = {
  id_match: number
  id_adotante: number
  id_animal: number
  data_pedido: Date
  status: $Enums.StatusMatch
  _count: MatchCountAggregateOutputType | null
  _avg: MatchAvgAggregateOutputType | null
  _sum: MatchSumAggregateOutputType | null
  _min: MatchMinAggregateOutputType | null
  _max: MatchMaxAggregateOutputType | null
}

export type GetMatchGroupByPayload<T extends MatchGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<MatchGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof MatchGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], MatchGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], MatchGroupByOutputType[P]>
      }
    >
  >



export type MatchWhereInput = {
  AND?: Prisma.MatchWhereInput | Prisma.MatchWhereInput[]
  OR?: Prisma.MatchWhereInput[]
  NOT?: Prisma.MatchWhereInput | Prisma.MatchWhereInput[]
  id_match?: Prisma.IntFilter<"Match"> | number
  id_adotante?: Prisma.IntFilter<"Match"> | number
  id_animal?: Prisma.IntFilter<"Match"> | number
  data_pedido?: Prisma.DateTimeFilter<"Match"> | Date | string
  status?: Prisma.EnumStatusMatchFilter<"Match"> | $Enums.StatusMatch
  adotante?: Prisma.XOR<Prisma.AdotanteScalarRelationFilter, Prisma.AdotanteWhereInput>
  animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>
}

export type MatchOrderByWithRelationInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  data_pedido?: Prisma.SortOrder
  status?: Prisma.SortOrder
  adotante?: Prisma.AdotanteOrderByWithRelationInput
  animal?: Prisma.AnimalOrderByWithRelationInput
}

export type MatchWhereUniqueInput = Prisma.AtLeast<{
  id_match?: number
  AND?: Prisma.MatchWhereInput | Prisma.MatchWhereInput[]
  OR?: Prisma.MatchWhereInput[]
  NOT?: Prisma.MatchWhereInput | Prisma.MatchWhereInput[]
  id_adotante?: Prisma.IntFilter<"Match"> | number
  id_animal?: Prisma.IntFilter<"Match"> | number
  data_pedido?: Prisma.DateTimeFilter<"Match"> | Date | string
  status?: Prisma.EnumStatusMatchFilter<"Match"> | $Enums.StatusMatch
  adotante?: Prisma.XOR<Prisma.AdotanteScalarRelationFilter, Prisma.AdotanteWhereInput>
  animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>
}, "id_match">

export type MatchOrderByWithAggregationInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  data_pedido?: Prisma.SortOrder
  status?: Prisma.SortOrder
  _count?: Prisma.MatchCountOrderByAggregateInput
  _avg?: Prisma.MatchAvgOrderByAggregateInput
  _max?: Prisma.MatchMaxOrderByAggregateInput
  _min?: Prisma.MatchMinOrderByAggregateInput
  _sum?: Prisma.MatchSumOrderByAggregateInput
}

export type MatchScalarWhereWithAggregatesInput = {
  AND?: Prisma.MatchScalarWhereWithAggregatesInput | Prisma.MatchScalarWhereWithAggregatesInput[]
  OR?: Prisma.MatchScalarWhereWithAggregatesInput[]
  NOT?: Prisma.MatchScalarWhereWithAggregatesInput | Prisma.MatchScalarWhereWithAggregatesInput[]
  id_match?: Prisma.IntWithAggregatesFilter<"Match"> | number
  id_adotante?: Prisma.IntWithAggregatesFilter<"Match"> | number
  id_animal?: Prisma.IntWithAggregatesFilter<"Match"> | number
  data_pedido?: Prisma.DateTimeWithAggregatesFilter<"Match"> | Date | string
  status?: Prisma.EnumStatusMatchWithAggregatesFilter<"Match"> | $Enums.StatusMatch
}

export type MatchCreateInput = {
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
  adotante: Prisma.AdotanteCreateNestedOneWithoutMatchesInput
  animal: Prisma.AnimalCreateNestedOneWithoutMatchesInput
}

export type MatchUncheckedCreateInput = {
  id_match?: number
  id_adotante: number
  id_animal: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchUpdateInput = {
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
  adotante?: Prisma.AdotanteUpdateOneRequiredWithoutMatchesNestedInput
  animal?: Prisma.AnimalUpdateOneRequiredWithoutMatchesNestedInput
}

export type MatchUncheckedUpdateInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchCreateManyInput = {
  id_match?: number
  id_adotante: number
  id_animal: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchUpdateManyMutationInput = {
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchUncheckedUpdateManyInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchListRelationFilter = {
  every?: Prisma.MatchWhereInput
  some?: Prisma.MatchWhereInput
  none?: Prisma.MatchWhereInput
}

export type MatchOrderByRelationAggregateInput = {
  _count?: Prisma.SortOrder
}

export type MatchCountOrderByAggregateInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  data_pedido?: Prisma.SortOrder
  status?: Prisma.SortOrder
}

export type MatchAvgOrderByAggregateInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
}

export type MatchMaxOrderByAggregateInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  data_pedido?: Prisma.SortOrder
  status?: Prisma.SortOrder
}

export type MatchMinOrderByAggregateInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  data_pedido?: Prisma.SortOrder
  status?: Prisma.SortOrder
}

export type MatchSumOrderByAggregateInput = {
  id_match?: Prisma.SortOrder
  id_adotante?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
}

export type MatchCreateNestedManyWithoutAnimalInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput> | Prisma.MatchCreateWithoutAnimalInput[] | Prisma.MatchUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAnimalInput | Prisma.MatchCreateOrConnectWithoutAnimalInput[]
  createMany?: Prisma.MatchCreateManyAnimalInputEnvelope
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
}

export type MatchUncheckedCreateNestedManyWithoutAnimalInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput> | Prisma.MatchCreateWithoutAnimalInput[] | Prisma.MatchUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAnimalInput | Prisma.MatchCreateOrConnectWithoutAnimalInput[]
  createMany?: Prisma.MatchCreateManyAnimalInputEnvelope
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
}

export type MatchUpdateManyWithoutAnimalNestedInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput> | Prisma.MatchCreateWithoutAnimalInput[] | Prisma.MatchUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAnimalInput | Prisma.MatchCreateOrConnectWithoutAnimalInput[]
  upsert?: Prisma.MatchUpsertWithWhereUniqueWithoutAnimalInput | Prisma.MatchUpsertWithWhereUniqueWithoutAnimalInput[]
  createMany?: Prisma.MatchCreateManyAnimalInputEnvelope
  set?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  disconnect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  delete?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  update?: Prisma.MatchUpdateWithWhereUniqueWithoutAnimalInput | Prisma.MatchUpdateWithWhereUniqueWithoutAnimalInput[]
  updateMany?: Prisma.MatchUpdateManyWithWhereWithoutAnimalInput | Prisma.MatchUpdateManyWithWhereWithoutAnimalInput[]
  deleteMany?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
}

export type MatchUncheckedUpdateManyWithoutAnimalNestedInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput> | Prisma.MatchCreateWithoutAnimalInput[] | Prisma.MatchUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAnimalInput | Prisma.MatchCreateOrConnectWithoutAnimalInput[]
  upsert?: Prisma.MatchUpsertWithWhereUniqueWithoutAnimalInput | Prisma.MatchUpsertWithWhereUniqueWithoutAnimalInput[]
  createMany?: Prisma.MatchCreateManyAnimalInputEnvelope
  set?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  disconnect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  delete?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  update?: Prisma.MatchUpdateWithWhereUniqueWithoutAnimalInput | Prisma.MatchUpdateWithWhereUniqueWithoutAnimalInput[]
  updateMany?: Prisma.MatchUpdateManyWithWhereWithoutAnimalInput | Prisma.MatchUpdateManyWithWhereWithoutAnimalInput[]
  deleteMany?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
}

export type MatchCreateNestedManyWithoutAdotanteInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput> | Prisma.MatchCreateWithoutAdotanteInput[] | Prisma.MatchUncheckedCreateWithoutAdotanteInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAdotanteInput | Prisma.MatchCreateOrConnectWithoutAdotanteInput[]
  createMany?: Prisma.MatchCreateManyAdotanteInputEnvelope
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
}

export type MatchUncheckedCreateNestedManyWithoutAdotanteInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput> | Prisma.MatchCreateWithoutAdotanteInput[] | Prisma.MatchUncheckedCreateWithoutAdotanteInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAdotanteInput | Prisma.MatchCreateOrConnectWithoutAdotanteInput[]
  createMany?: Prisma.MatchCreateManyAdotanteInputEnvelope
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
}

export type MatchUpdateManyWithoutAdotanteNestedInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput> | Prisma.MatchCreateWithoutAdotanteInput[] | Prisma.MatchUncheckedCreateWithoutAdotanteInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAdotanteInput | Prisma.MatchCreateOrConnectWithoutAdotanteInput[]
  upsert?: Prisma.MatchUpsertWithWhereUniqueWithoutAdotanteInput | Prisma.MatchUpsertWithWhereUniqueWithoutAdotanteInput[]
  createMany?: Prisma.MatchCreateManyAdotanteInputEnvelope
  set?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  disconnect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  delete?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  update?: Prisma.MatchUpdateWithWhereUniqueWithoutAdotanteInput | Prisma.MatchUpdateWithWhereUniqueWithoutAdotanteInput[]
  updateMany?: Prisma.MatchUpdateManyWithWhereWithoutAdotanteInput | Prisma.MatchUpdateManyWithWhereWithoutAdotanteInput[]
  deleteMany?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
}

export type MatchUncheckedUpdateManyWithoutAdotanteNestedInput = {
  create?: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput> | Prisma.MatchCreateWithoutAdotanteInput[] | Prisma.MatchUncheckedCreateWithoutAdotanteInput[]
  connectOrCreate?: Prisma.MatchCreateOrConnectWithoutAdotanteInput | Prisma.MatchCreateOrConnectWithoutAdotanteInput[]
  upsert?: Prisma.MatchUpsertWithWhereUniqueWithoutAdotanteInput | Prisma.MatchUpsertWithWhereUniqueWithoutAdotanteInput[]
  createMany?: Prisma.MatchCreateManyAdotanteInputEnvelope
  set?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  disconnect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  delete?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  connect?: Prisma.MatchWhereUniqueInput | Prisma.MatchWhereUniqueInput[]
  update?: Prisma.MatchUpdateWithWhereUniqueWithoutAdotanteInput | Prisma.MatchUpdateWithWhereUniqueWithoutAdotanteInput[]
  updateMany?: Prisma.MatchUpdateManyWithWhereWithoutAdotanteInput | Prisma.MatchUpdateManyWithWhereWithoutAdotanteInput[]
  deleteMany?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
}

export type EnumStatusMatchFieldUpdateOperationsInput = {
  set?: $Enums.StatusMatch
}

export type MatchCreateWithoutAnimalInput = {
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
  adotante: Prisma.AdotanteCreateNestedOneWithoutMatchesInput
}

export type MatchUncheckedCreateWithoutAnimalInput = {
  id_match?: number
  id_adotante: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchCreateOrConnectWithoutAnimalInput = {
  where: Prisma.MatchWhereUniqueInput
  create: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput>
}

export type MatchCreateManyAnimalInputEnvelope = {
  data: Prisma.MatchCreateManyAnimalInput | Prisma.MatchCreateManyAnimalInput[]
  skipDuplicates?: boolean
}

export type MatchUpsertWithWhereUniqueWithoutAnimalInput = {
  where: Prisma.MatchWhereUniqueInput
  update: Prisma.XOR<Prisma.MatchUpdateWithoutAnimalInput, Prisma.MatchUncheckedUpdateWithoutAnimalInput>
  create: Prisma.XOR<Prisma.MatchCreateWithoutAnimalInput, Prisma.MatchUncheckedCreateWithoutAnimalInput>
}

export type MatchUpdateWithWhereUniqueWithoutAnimalInput = {
  where: Prisma.MatchWhereUniqueInput
  data: Prisma.XOR<Prisma.MatchUpdateWithoutAnimalInput, Prisma.MatchUncheckedUpdateWithoutAnimalInput>
}

export type MatchUpdateManyWithWhereWithoutAnimalInput = {
  where: Prisma.MatchScalarWhereInput
  data: Prisma.XOR<Prisma.MatchUpdateManyMutationInput, Prisma.MatchUncheckedUpdateManyWithoutAnimalInput>
}

export type MatchScalarWhereInput = {
  AND?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
  OR?: Prisma.MatchScalarWhereInput[]
  NOT?: Prisma.MatchScalarWhereInput | Prisma.MatchScalarWhereInput[]
  id_match?: Prisma.IntFilter<"Match"> | number
  id_adotante?: Prisma.IntFilter<"Match"> | number
  id_animal?: Prisma.IntFilter<"Match"> | number
  data_pedido?: Prisma.DateTimeFilter<"Match"> | Date | string
  status?: Prisma.EnumStatusMatchFilter<"Match"> | $Enums.StatusMatch
}

export type MatchCreateWithoutAdotanteInput = {
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
  animal: Prisma.AnimalCreateNestedOneWithoutMatchesInput
}

export type MatchUncheckedCreateWithoutAdotanteInput = {
  id_match?: number
  id_animal: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchCreateOrConnectWithoutAdotanteInput = {
  where: Prisma.MatchWhereUniqueInput
  create: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput>
}

export type MatchCreateManyAdotanteInputEnvelope = {
  data: Prisma.MatchCreateManyAdotanteInput | Prisma.MatchCreateManyAdotanteInput[]
  skipDuplicates?: boolean
}

export type MatchUpsertWithWhereUniqueWithoutAdotanteInput = {
  where: Prisma.MatchWhereUniqueInput
  update: Prisma.XOR<Prisma.MatchUpdateWithoutAdotanteInput, Prisma.MatchUncheckedUpdateWithoutAdotanteInput>
  create: Prisma.XOR<Prisma.MatchCreateWithoutAdotanteInput, Prisma.MatchUncheckedCreateWithoutAdotanteInput>
}

export type MatchUpdateWithWhereUniqueWithoutAdotanteInput = {
  where: Prisma.MatchWhereUniqueInput
  data: Prisma.XOR<Prisma.MatchUpdateWithoutAdotanteInput, Prisma.MatchUncheckedUpdateWithoutAdotanteInput>
}

export type MatchUpdateManyWithWhereWithoutAdotanteInput = {
  where: Prisma.MatchScalarWhereInput
  data: Prisma.XOR<Prisma.MatchUpdateManyMutationInput, Prisma.MatchUncheckedUpdateManyWithoutAdotanteInput>
}

export type MatchCreateManyAnimalInput = {
  id_match?: number
  id_adotante: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchUpdateWithoutAnimalInput = {
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
  adotante?: Prisma.AdotanteUpdateOneRequiredWithoutMatchesNestedInput
}

export type MatchUncheckedUpdateWithoutAnimalInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchUncheckedUpdateManyWithoutAnimalInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_adotante?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchCreateManyAdotanteInput = {
  id_match?: number
  id_animal: number
  data_pedido?: Date | string
  status?: $Enums.StatusMatch
}

export type MatchUpdateWithoutAdotanteInput = {
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
  animal?: Prisma.AnimalUpdateOneRequiredWithoutMatchesNestedInput
}

export type MatchUncheckedUpdateWithoutAdotanteInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}

export type MatchUncheckedUpdateManyWithoutAdotanteInput = {
  id_match?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_pedido?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  status?: Prisma.EnumStatusMatchFieldUpdateOperationsInput | $Enums.StatusMatch
}



export type MatchSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_match?: boolean
  id_adotante?: boolean
  id_animal?: boolean
  data_pedido?: boolean
  status?: boolean
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}, ExtArgs["result"]["match"]>

export type MatchSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_match?: boolean
  id_adotante?: boolean
  id_animal?: boolean
  data_pedido?: boolean
  status?: boolean
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}, ExtArgs["result"]["match"]>

export type MatchSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_match?: boolean
  id_adotante?: boolean
  id_animal?: boolean
  data_pedido?: boolean
  status?: boolean
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}, ExtArgs["result"]["match"]>

export type MatchSelectScalar = {
  id_match?: boolean
  id_adotante?: boolean
  id_animal?: boolean
  data_pedido?: boolean
  status?: boolean
}

export type MatchOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_match" | "id_adotante" | "id_animal" | "data_pedido" | "status", ExtArgs["result"]["match"]>
export type MatchInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}
export type MatchIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}
export type MatchIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  adotante?: boolean | Prisma.AdotanteDefaultArgs<ExtArgs>
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
}

export type $MatchPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Match"
  objects: {
    adotante: Prisma.$AdotantePayload<ExtArgs>
    animal: Prisma.$AnimalPayload<ExtArgs>
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_match: number
    id_adotante: number
    id_animal: number
    data_pedido: Date
    status: $Enums.StatusMatch
  }, ExtArgs["result"]["match"]>
  composites: {}
}

export type MatchGetPayload<S extends boolean | null | undefined | MatchDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$MatchPayload, S>

export type MatchCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<MatchFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: MatchCountAggregateInputType | true
  }

export interface MatchDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Match'], meta: { name: 'Match' } }
     
                                                    
                                                                  
             
                     
                                                  
               
                                   
        
       
     
  findUnique<T extends MatchFindUniqueArgs>(args: Prisma.SelectSubset<T, MatchFindUniqueArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                       
                              
                                                                         
             
                     
                                                         
               
                                   
        
       
     
  findUniqueOrThrow<T extends MatchFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, MatchFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                  
                                                                              
                                                     
                                                                 
             
                     
                                                 
               
                                   
        
       
     
  findFirst<T extends MatchFindFirstArgs>(args?: Prisma.SelectSubset<T, MatchFindFirstArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                    
                                                                               
                                                                              
                                                     
                                                                        
             
                     
                                                        
               
                                   
        
       
     
  findFirstOrThrow<T extends MatchFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, MatchFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                       
                                                                              
                                                     
                                                                                          
             
                       
                                                  
     
                            
                                                              
     
                                  
                                                                                              
     
     
  findMany<T extends MatchFindManyArgs>(args?: Prisma.SelectSubset<T, MatchFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                    
                                                                 
             
                        
                                              
              
                                      
        
       
     
     
  create<T extends MatchCreateArgs>(args: Prisma.SelectSubset<T, MatchCreateArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                         
                                                                          
             
                           
                                                  
              
                                 
        
       
         
     
  createMany<T extends MatchCreateManyArgs>(args?: Prisma.SelectSubset<T, MatchCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                    
                                                                                   
             
                           
                                                           
              
                                 
        
       
     
                                                          
                                                                           
                                  
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends MatchCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, MatchCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                    
                                                                   
             
                        
                                              
               
                                          
        
       
     
     
  delete<T extends MatchDeleteArgs>(args: Prisma.SelectSubset<T, MatchDeleteArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                      
                                                                   
             
                        
                                              
               
                                   
         
              
                                 
        
       
     
     
  update<T extends MatchUpdateArgs>(args: Prisma.SelectSubset<T, MatchUpdateArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                 
                                                                               
             
                            
                                                      
               
                                   
        
       
     
     
  deleteMany<T extends MatchDeleteManyArgs>(args?: Prisma.SelectSubset<T, MatchDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                 
                                                                              
                                                     
                                                                              
             
                           
                                                  
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends MatchUpdateManyArgs>(args: Prisma.SelectSubset<T, MatchUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                              
                                                                                   
             
                           
                                                           
               
                                   
         
              
                                 
        
       
     
                                                                  
                                                                           
                                  
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends MatchUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, MatchUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                
                                                                           
             
                                
                                              
                
                                      
         
                
                                                 
         
               
                                                          
        
       
     
  upsert<T extends MatchUpsertArgs>(args: Prisma.SelectSubset<T, MatchUpsertArgs<ExtArgs>>): Prisma.Prisma__MatchClient<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                 
                                                                              
                                                     
                                                                         
             
                                   
                                             
               
                                                           
        
       
     
  count<T extends MatchCountArgs>(
    args?: Prisma.Subset<T, MatchCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], MatchCountAggregateOutputType>
      : number
  >

     
                                                              
                                                                              
                                                     
                                                                                                             
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends MatchAggregateArgs>(args: Prisma.Subset<T, MatchAggregateArgs>): Prisma.PrismaPromise<GetMatchAggregateType<T>>

     
                    
                                                                              
                                                     
                                                         
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends MatchGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: MatchGroupByArgs['orderBy'] }
      : { orderBy?: MatchGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, MatchGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMatchGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                            
   
readonly fields: MatchFieldRefs;
}

   
                                                              
                                        
                                                              
                                                        
   
export interface Prisma__MatchClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  adotante<T extends Prisma.AdotanteDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AdotanteDefaultArgs<ExtArgs>>): Prisma.Prisma__AdotanteClient<runtime.Types.Result.GetResult<Prisma.$AdotantePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
  animal<T extends Prisma.AnimalDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AnimalDefaultArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                            
   
export interface MatchFieldRefs {
  readonly id_match: Prisma.FieldRef<"Match", 'Int'>
  readonly id_adotante: Prisma.FieldRef<"Match", 'Int'>
  readonly id_animal: Prisma.FieldRef<"Match", 'Int'>
  readonly data_pedido: Prisma.FieldRef<"Match", 'DateTime'>
  readonly status: Prisma.FieldRef<"Match", 'StatusMatch'>
}
    

                    
   
                   
   
export type MatchFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                  
     
  where: Prisma.MatchWhereUniqueInput
}

   
                          
   
export type MatchFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                  
     
  where: Prisma.MatchWhereUniqueInput
}

   
                  
   
export type MatchFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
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

   
                         
   
export type MatchFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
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

   
                 
   
export type MatchFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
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

   
               
   
export type MatchCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                       
     
  data: Prisma.XOR<Prisma.MatchCreateInput, Prisma.MatchUncheckedCreateInput>
}

   
                   
   
export type MatchCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                          
     
  data: Prisma.MatchCreateManyInput | Prisma.MatchCreateManyInput[]
  skipDuplicates?: boolean
}

   
                            
   
export type MatchCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelectCreateManyAndReturn<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                          
     
  data: Prisma.MatchCreateManyInput | Prisma.MatchCreateManyInput[]
  skipDuplicates?: boolean
     
                                                 
     
  include?: Prisma.MatchIncludeCreateManyAndReturn<ExtArgs> | null
}

   
               
   
export type MatchUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                       
     
  data: Prisma.XOR<Prisma.MatchUpdateInput, Prisma.MatchUncheckedUpdateInput>
     
                                   
     
  where: Prisma.MatchWhereUniqueInput
}

   
                   
   
export type MatchUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                     
     
  data: Prisma.XOR<Prisma.MatchUpdateManyMutationInput, Prisma.MatchUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.MatchWhereInput
     
                                      
     
  limit?: number
}

   
                            
   
export type MatchUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelectUpdateManyAndReturn<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                     
     
  data: Prisma.XOR<Prisma.MatchUpdateManyMutationInput, Prisma.MatchUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.MatchWhereInput
     
                                      
     
  limit?: number
     
                                                 
     
  include?: Prisma.MatchIncludeUpdateManyAndReturn<ExtArgs> | null
}

   
               
   
export type MatchUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                                                    
     
  where: Prisma.MatchWhereUniqueInput
     
                                                                                                      
     
  create: Prisma.XOR<Prisma.MatchCreateInput, Prisma.MatchUncheckedCreateInput>
     
                                                                                              
     
  update: Prisma.XOR<Prisma.MatchUpdateInput, Prisma.MatchUncheckedUpdateInput>
}

   
               
   
export type MatchDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
     
                                  
     
  where: Prisma.MatchWhereUniqueInput
}

   
                   
   
export type MatchDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                   
     
  where?: Prisma.MatchWhereInput
     
                                      
     
  limit?: number
}

   
                       
   
export type MatchDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
  select?: Prisma.MatchSelect<ExtArgs> | null
     
                                        
     
  omit?: Prisma.MatchOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.MatchInclude<ExtArgs> | null
}
