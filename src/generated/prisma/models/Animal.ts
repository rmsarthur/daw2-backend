
                                                                     
                    
                                        
               
  
                                                              
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
               
   
   
export type AnimalModel = runtime.Types.Result.DefaultSelection<Prisma.$AnimalPayload>

export type AggregateAnimal = {
  _count: AnimalCountAggregateOutputType | null
  _avg: AnimalAvgAggregateOutputType | null
  _sum: AnimalSumAggregateOutputType | null
  _min: AnimalMinAggregateOutputType | null
  _max: AnimalMaxAggregateOutputType | null
}

export type AnimalAvgAggregateOutputType = {
  id_animal: number | null
  id_instituicao: number | null
}

export type AnimalSumAggregateOutputType = {
  id_animal: number | null
  id_instituicao: number | null
}

export type AnimalMinAggregateOutputType = {
  id_animal: number | null
  raca: string | null
  tipo: string | null
  data_nascimento: Date | null
  detalhes: string | null
  foto: string | null
  id_instituicao: number | null
}

export type AnimalMaxAggregateOutputType = {
  id_animal: number | null
  raca: string | null
  tipo: string | null
  data_nascimento: Date | null
  detalhes: string | null
  foto: string | null
  id_instituicao: number | null
}

export type AnimalCountAggregateOutputType = {
  id_animal: number
  raca: number
  tipo: number
  data_nascimento: number
  detalhes: number
  foto: number
  id_instituicao: number
  _all: number
}


export type AnimalAvgAggregateInputType = {
  id_animal?: true
  id_instituicao?: true
}

export type AnimalSumAggregateInputType = {
  id_animal?: true
  id_instituicao?: true
}

export type AnimalMinAggregateInputType = {
  id_animal?: true
  raca?: true
  tipo?: true
  data_nascimento?: true
  detalhes?: true
  foto?: true
  id_instituicao?: true
}

export type AnimalMaxAggregateInputType = {
  id_animal?: true
  raca?: true
  tipo?: true
  data_nascimento?: true
  detalhes?: true
  foto?: true
  id_instituicao?: true
}

export type AnimalCountAggregateInputType = {
  id_animal?: true
  raca?: true
  tipo?: true
  data_nascimento?: true
  detalhes?: true
  foto?: true
  id_instituicao?: true
  _all?: true
}

export type AnimalAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                      
     
  where?: Prisma.AnimalWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.AnimalWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                       
     
                           
     
  _count?: true | AnimalCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: AnimalAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: AnimalSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: AnimalMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: AnimalMaxAggregateInputType
}

export type GetAnimalAggregateType<T extends AnimalAggregateArgs> = {
      [P in keyof T & keyof AggregateAnimal]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateAnimal[P]>
    : Prisma.GetScalarType<T[P], AggregateAnimal[P]>
}




export type AnimalGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AnimalWhereInput
  orderBy?: Prisma.AnimalOrderByWithAggregationInput | Prisma.AnimalOrderByWithAggregationInput[]
  by: Prisma.AnimalScalarFieldEnum[] | Prisma.AnimalScalarFieldEnum
  having?: Prisma.AnimalScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: AnimalCountAggregateInputType | true
  _avg?: AnimalAvgAggregateInputType
  _sum?: AnimalSumAggregateInputType
  _min?: AnimalMinAggregateInputType
  _max?: AnimalMaxAggregateInputType
}

export type AnimalGroupByOutputType = {
  id_animal: number
  raca: string | null
  tipo: string
  data_nascimento: Date | null
  detalhes: string | null
  foto: string | null
  id_instituicao: number
  _count: AnimalCountAggregateOutputType | null
  _avg: AnimalAvgAggregateOutputType | null
  _sum: AnimalSumAggregateOutputType | null
  _min: AnimalMinAggregateOutputType | null
  _max: AnimalMaxAggregateOutputType | null
}

export type GetAnimalGroupByPayload<T extends AnimalGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<AnimalGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof AnimalGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], AnimalGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], AnimalGroupByOutputType[P]>
      }
    >
  >



export type AnimalWhereInput = {
  AND?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[]
  OR?: Prisma.AnimalWhereInput[]
  NOT?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[]
  id_animal?: Prisma.IntFilter<"Animal"> | number
  raca?: Prisma.StringNullableFilter<"Animal"> | string | null
  tipo?: Prisma.StringFilter<"Animal"> | string
  data_nascimento?: Prisma.DateTimeNullableFilter<"Animal"> | Date | string | null
  detalhes?: Prisma.StringNullableFilter<"Animal"> | string | null
  foto?: Prisma.StringNullableFilter<"Animal"> | string | null
  id_instituicao?: Prisma.IntFilter<"Animal"> | number
  instituicao?: Prisma.XOR<Prisma.InstituicaoScalarRelationFilter, Prisma.InstituicaoWhereInput>
  vacinas?: Prisma.AnimalVacinaListRelationFilter
  matches?: Prisma.MatchListRelationFilter
}

export type AnimalOrderByWithRelationInput = {
  id_animal?: Prisma.SortOrder
  raca?: Prisma.SortOrderInput | Prisma.SortOrder
  tipo?: Prisma.SortOrder
  data_nascimento?: Prisma.SortOrderInput | Prisma.SortOrder
  detalhes?: Prisma.SortOrderInput | Prisma.SortOrder
  foto?: Prisma.SortOrderInput | Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
  instituicao?: Prisma.InstituicaoOrderByWithRelationInput
  vacinas?: Prisma.AnimalVacinaOrderByRelationAggregateInput
  matches?: Prisma.MatchOrderByRelationAggregateInput
}

export type AnimalWhereUniqueInput = Prisma.AtLeast<{
  id_animal?: number
  AND?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[]
  OR?: Prisma.AnimalWhereInput[]
  NOT?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[]
  raca?: Prisma.StringNullableFilter<"Animal"> | string | null
  tipo?: Prisma.StringFilter<"Animal"> | string
  data_nascimento?: Prisma.DateTimeNullableFilter<"Animal"> | Date | string | null
  detalhes?: Prisma.StringNullableFilter<"Animal"> | string | null
  foto?: Prisma.StringNullableFilter<"Animal"> | string | null
  id_instituicao?: Prisma.IntFilter<"Animal"> | number
  instituicao?: Prisma.XOR<Prisma.InstituicaoScalarRelationFilter, Prisma.InstituicaoWhereInput>
  vacinas?: Prisma.AnimalVacinaListRelationFilter
  matches?: Prisma.MatchListRelationFilter
}, "id_animal">

export type AnimalOrderByWithAggregationInput = {
  id_animal?: Prisma.SortOrder
  raca?: Prisma.SortOrderInput | Prisma.SortOrder
  tipo?: Prisma.SortOrder
  data_nascimento?: Prisma.SortOrderInput | Prisma.SortOrder
  detalhes?: Prisma.SortOrderInput | Prisma.SortOrder
  foto?: Prisma.SortOrderInput | Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
  _count?: Prisma.AnimalCountOrderByAggregateInput
  _avg?: Prisma.AnimalAvgOrderByAggregateInput
  _max?: Prisma.AnimalMaxOrderByAggregateInput
  _min?: Prisma.AnimalMinOrderByAggregateInput
  _sum?: Prisma.AnimalSumOrderByAggregateInput
}

export type AnimalScalarWhereWithAggregatesInput = {
  AND?: Prisma.AnimalScalarWhereWithAggregatesInput | Prisma.AnimalScalarWhereWithAggregatesInput[]
  OR?: Prisma.AnimalScalarWhereWithAggregatesInput[]
  NOT?: Prisma.AnimalScalarWhereWithAggregatesInput | Prisma.AnimalScalarWhereWithAggregatesInput[]
  id_animal?: Prisma.IntWithAggregatesFilter<"Animal"> | number
  raca?: Prisma.StringNullableWithAggregatesFilter<"Animal"> | string | null
  tipo?: Prisma.StringWithAggregatesFilter<"Animal"> | string
  data_nascimento?: Prisma.DateTimeNullableWithAggregatesFilter<"Animal"> | Date | string | null
  detalhes?: Prisma.StringNullableWithAggregatesFilter<"Animal"> | string | null
  foto?: Prisma.StringNullableWithAggregatesFilter<"Animal"> | string | null
  id_instituicao?: Prisma.IntWithAggregatesFilter<"Animal"> | number
}

export type AnimalCreateInput = {
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  instituicao: Prisma.InstituicaoCreateNestedOneWithoutAnimaisInput
  vacinas?: Prisma.AnimalVacinaCreateNestedManyWithoutAnimalInput
  matches?: Prisma.MatchCreateNestedManyWithoutAnimalInput
}

export type AnimalUncheckedCreateInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  id_instituicao: number
  vacinas?: Prisma.AnimalVacinaUncheckedCreateNestedManyWithoutAnimalInput
  matches?: Prisma.MatchUncheckedCreateNestedManyWithoutAnimalInput
}

export type AnimalUpdateInput = {
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  instituicao?: Prisma.InstituicaoUpdateOneRequiredWithoutAnimaisNestedInput
  vacinas?: Prisma.AnimalVacinaUpdateManyWithoutAnimalNestedInput
  matches?: Prisma.MatchUpdateManyWithoutAnimalNestedInput
}

export type AnimalUncheckedUpdateInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  vacinas?: Prisma.AnimalVacinaUncheckedUpdateManyWithoutAnimalNestedInput
  matches?: Prisma.MatchUncheckedUpdateManyWithoutAnimalNestedInput
}

export type AnimalCreateManyInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  id_instituicao: number
}

export type AnimalUpdateManyMutationInput = {
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}

export type AnimalUncheckedUpdateManyInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
}

export type AnimalListRelationFilter = {
  every?: Prisma.AnimalWhereInput
  some?: Prisma.AnimalWhereInput
  none?: Prisma.AnimalWhereInput
}

export type AnimalOrderByRelationAggregateInput = {
  _count?: Prisma.SortOrder
}

export type AnimalCountOrderByAggregateInput = {
  id_animal?: Prisma.SortOrder
  raca?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  data_nascimento?: Prisma.SortOrder
  detalhes?: Prisma.SortOrder
  foto?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type AnimalAvgOrderByAggregateInput = {
  id_animal?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type AnimalMaxOrderByAggregateInput = {
  id_animal?: Prisma.SortOrder
  raca?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  data_nascimento?: Prisma.SortOrder
  detalhes?: Prisma.SortOrder
  foto?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type AnimalMinOrderByAggregateInput = {
  id_animal?: Prisma.SortOrder
  raca?: Prisma.SortOrder
  tipo?: Prisma.SortOrder
  data_nascimento?: Prisma.SortOrder
  detalhes?: Prisma.SortOrder
  foto?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type AnimalSumOrderByAggregateInput = {
  id_animal?: Prisma.SortOrder
  id_instituicao?: Prisma.SortOrder
}

export type AnimalScalarRelationFilter = {
  is?: Prisma.AnimalWhereInput
  isNot?: Prisma.AnimalWhereInput
}

export type AnimalCreateNestedManyWithoutInstituicaoInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput> | Prisma.AnimalCreateWithoutInstituicaoInput[] | Prisma.AnimalUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutInstituicaoInput | Prisma.AnimalCreateOrConnectWithoutInstituicaoInput[]
  createMany?: Prisma.AnimalCreateManyInstituicaoInputEnvelope
  connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
}

export type AnimalUncheckedCreateNestedManyWithoutInstituicaoInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput> | Prisma.AnimalCreateWithoutInstituicaoInput[] | Prisma.AnimalUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutInstituicaoInput | Prisma.AnimalCreateOrConnectWithoutInstituicaoInput[]
  createMany?: Prisma.AnimalCreateManyInstituicaoInputEnvelope
  connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
}

export type AnimalUpdateManyWithoutInstituicaoNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput> | Prisma.AnimalCreateWithoutInstituicaoInput[] | Prisma.AnimalUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutInstituicaoInput | Prisma.AnimalCreateOrConnectWithoutInstituicaoInput[]
  upsert?: Prisma.AnimalUpsertWithWhereUniqueWithoutInstituicaoInput | Prisma.AnimalUpsertWithWhereUniqueWithoutInstituicaoInput[]
  createMany?: Prisma.AnimalCreateManyInstituicaoInputEnvelope
  set?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  disconnect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  delete?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  update?: Prisma.AnimalUpdateWithWhereUniqueWithoutInstituicaoInput | Prisma.AnimalUpdateWithWhereUniqueWithoutInstituicaoInput[]
  updateMany?: Prisma.AnimalUpdateManyWithWhereWithoutInstituicaoInput | Prisma.AnimalUpdateManyWithWhereWithoutInstituicaoInput[]
  deleteMany?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[]
}

export type AnimalUncheckedUpdateManyWithoutInstituicaoNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput> | Prisma.AnimalCreateWithoutInstituicaoInput[] | Prisma.AnimalUncheckedCreateWithoutInstituicaoInput[]
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutInstituicaoInput | Prisma.AnimalCreateOrConnectWithoutInstituicaoInput[]
  upsert?: Prisma.AnimalUpsertWithWhereUniqueWithoutInstituicaoInput | Prisma.AnimalUpsertWithWhereUniqueWithoutInstituicaoInput[]
  createMany?: Prisma.AnimalCreateManyInstituicaoInputEnvelope
  set?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  disconnect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  delete?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[]
  update?: Prisma.AnimalUpdateWithWhereUniqueWithoutInstituicaoInput | Prisma.AnimalUpdateWithWhereUniqueWithoutInstituicaoInput[]
  updateMany?: Prisma.AnimalUpdateManyWithWhereWithoutInstituicaoInput | Prisma.AnimalUpdateManyWithWhereWithoutInstituicaoInput[]
  deleteMany?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[]
}

export type NullableDateTimeFieldUpdateOperationsInput = {
  set?: Date | string | null
}

export type AnimalCreateNestedOneWithoutVacinasInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutVacinasInput, Prisma.AnimalUncheckedCreateWithoutVacinasInput>
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutVacinasInput
  connect?: Prisma.AnimalWhereUniqueInput
}

export type AnimalUpdateOneRequiredWithoutVacinasNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutVacinasInput, Prisma.AnimalUncheckedCreateWithoutVacinasInput>
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutVacinasInput
  upsert?: Prisma.AnimalUpsertWithoutVacinasInput
  connect?: Prisma.AnimalWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.AnimalUpdateToOneWithWhereWithoutVacinasInput, Prisma.AnimalUpdateWithoutVacinasInput>, Prisma.AnimalUncheckedUpdateWithoutVacinasInput>
}

export type AnimalCreateNestedOneWithoutMatchesInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutMatchesInput, Prisma.AnimalUncheckedCreateWithoutMatchesInput>
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutMatchesInput
  connect?: Prisma.AnimalWhereUniqueInput
}

export type AnimalUpdateOneRequiredWithoutMatchesNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalCreateWithoutMatchesInput, Prisma.AnimalUncheckedCreateWithoutMatchesInput>
  connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutMatchesInput
  upsert?: Prisma.AnimalUpsertWithoutMatchesInput
  connect?: Prisma.AnimalWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.AnimalUpdateToOneWithWhereWithoutMatchesInput, Prisma.AnimalUpdateWithoutMatchesInput>, Prisma.AnimalUncheckedUpdateWithoutMatchesInput>
}

export type AnimalCreateWithoutInstituicaoInput = {
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  vacinas?: Prisma.AnimalVacinaCreateNestedManyWithoutAnimalInput
  matches?: Prisma.MatchCreateNestedManyWithoutAnimalInput
}

export type AnimalUncheckedCreateWithoutInstituicaoInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  vacinas?: Prisma.AnimalVacinaUncheckedCreateNestedManyWithoutAnimalInput
  matches?: Prisma.MatchUncheckedCreateNestedManyWithoutAnimalInput
}

export type AnimalCreateOrConnectWithoutInstituicaoInput = {
  where: Prisma.AnimalWhereUniqueInput
  create: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput>
}

export type AnimalCreateManyInstituicaoInputEnvelope = {
  data: Prisma.AnimalCreateManyInstituicaoInput | Prisma.AnimalCreateManyInstituicaoInput[]
  skipDuplicates?: boolean
}

export type AnimalUpsertWithWhereUniqueWithoutInstituicaoInput = {
  where: Prisma.AnimalWhereUniqueInput
  update: Prisma.XOR<Prisma.AnimalUpdateWithoutInstituicaoInput, Prisma.AnimalUncheckedUpdateWithoutInstituicaoInput>
  create: Prisma.XOR<Prisma.AnimalCreateWithoutInstituicaoInput, Prisma.AnimalUncheckedCreateWithoutInstituicaoInput>
}

export type AnimalUpdateWithWhereUniqueWithoutInstituicaoInput = {
  where: Prisma.AnimalWhereUniqueInput
  data: Prisma.XOR<Prisma.AnimalUpdateWithoutInstituicaoInput, Prisma.AnimalUncheckedUpdateWithoutInstituicaoInput>
}

export type AnimalUpdateManyWithWhereWithoutInstituicaoInput = {
  where: Prisma.AnimalScalarWhereInput
  data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyWithoutInstituicaoInput>
}

export type AnimalScalarWhereInput = {
  AND?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[]
  OR?: Prisma.AnimalScalarWhereInput[]
  NOT?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[]
  id_animal?: Prisma.IntFilter<"Animal"> | number
  raca?: Prisma.StringNullableFilter<"Animal"> | string | null
  tipo?: Prisma.StringFilter<"Animal"> | string
  data_nascimento?: Prisma.DateTimeNullableFilter<"Animal"> | Date | string | null
  detalhes?: Prisma.StringNullableFilter<"Animal"> | string | null
  foto?: Prisma.StringNullableFilter<"Animal"> | string | null
  id_instituicao?: Prisma.IntFilter<"Animal"> | number
}

export type AnimalCreateWithoutVacinasInput = {
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  instituicao: Prisma.InstituicaoCreateNestedOneWithoutAnimaisInput
  matches?: Prisma.MatchCreateNestedManyWithoutAnimalInput
}

export type AnimalUncheckedCreateWithoutVacinasInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  id_instituicao: number
  matches?: Prisma.MatchUncheckedCreateNestedManyWithoutAnimalInput
}

export type AnimalCreateOrConnectWithoutVacinasInput = {
  where: Prisma.AnimalWhereUniqueInput
  create: Prisma.XOR<Prisma.AnimalCreateWithoutVacinasInput, Prisma.AnimalUncheckedCreateWithoutVacinasInput>
}

export type AnimalUpsertWithoutVacinasInput = {
  update: Prisma.XOR<Prisma.AnimalUpdateWithoutVacinasInput, Prisma.AnimalUncheckedUpdateWithoutVacinasInput>
  create: Prisma.XOR<Prisma.AnimalCreateWithoutVacinasInput, Prisma.AnimalUncheckedCreateWithoutVacinasInput>
  where?: Prisma.AnimalWhereInput
}

export type AnimalUpdateToOneWithWhereWithoutVacinasInput = {
  where?: Prisma.AnimalWhereInput
  data: Prisma.XOR<Prisma.AnimalUpdateWithoutVacinasInput, Prisma.AnimalUncheckedUpdateWithoutVacinasInput>
}

export type AnimalUpdateWithoutVacinasInput = {
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  instituicao?: Prisma.InstituicaoUpdateOneRequiredWithoutAnimaisNestedInput
  matches?: Prisma.MatchUpdateManyWithoutAnimalNestedInput
}

export type AnimalUncheckedUpdateWithoutVacinasInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  matches?: Prisma.MatchUncheckedUpdateManyWithoutAnimalNestedInput
}

export type AnimalCreateWithoutMatchesInput = {
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  instituicao: Prisma.InstituicaoCreateNestedOneWithoutAnimaisInput
  vacinas?: Prisma.AnimalVacinaCreateNestedManyWithoutAnimalInput
}

export type AnimalUncheckedCreateWithoutMatchesInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
  id_instituicao: number
  vacinas?: Prisma.AnimalVacinaUncheckedCreateNestedManyWithoutAnimalInput
}

export type AnimalCreateOrConnectWithoutMatchesInput = {
  where: Prisma.AnimalWhereUniqueInput
  create: Prisma.XOR<Prisma.AnimalCreateWithoutMatchesInput, Prisma.AnimalUncheckedCreateWithoutMatchesInput>
}

export type AnimalUpsertWithoutMatchesInput = {
  update: Prisma.XOR<Prisma.AnimalUpdateWithoutMatchesInput, Prisma.AnimalUncheckedUpdateWithoutMatchesInput>
  create: Prisma.XOR<Prisma.AnimalCreateWithoutMatchesInput, Prisma.AnimalUncheckedCreateWithoutMatchesInput>
  where?: Prisma.AnimalWhereInput
}

export type AnimalUpdateToOneWithWhereWithoutMatchesInput = {
  where?: Prisma.AnimalWhereInput
  data: Prisma.XOR<Prisma.AnimalUpdateWithoutMatchesInput, Prisma.AnimalUncheckedUpdateWithoutMatchesInput>
}

export type AnimalUpdateWithoutMatchesInput = {
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  instituicao?: Prisma.InstituicaoUpdateOneRequiredWithoutAnimaisNestedInput
  vacinas?: Prisma.AnimalVacinaUpdateManyWithoutAnimalNestedInput
}

export type AnimalUncheckedUpdateWithoutMatchesInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  vacinas?: Prisma.AnimalVacinaUncheckedUpdateManyWithoutAnimalNestedInput
}

export type AnimalCreateManyInstituicaoInput = {
  id_animal?: number
  raca?: string | null
  tipo: string
  data_nascimento?: Date | string | null
  detalhes?: string | null
  foto?: string | null
}

export type AnimalUpdateWithoutInstituicaoInput = {
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  vacinas?: Prisma.AnimalVacinaUpdateManyWithoutAnimalNestedInput
  matches?: Prisma.MatchUpdateManyWithoutAnimalNestedInput
}

export type AnimalUncheckedUpdateWithoutInstituicaoInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  vacinas?: Prisma.AnimalVacinaUncheckedUpdateManyWithoutAnimalNestedInput
  matches?: Prisma.MatchUncheckedUpdateManyWithoutAnimalNestedInput
}

export type AnimalUncheckedUpdateManyWithoutInstituicaoInput = {
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  raca?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  tipo?: Prisma.StringFieldUpdateOperationsInput | string
  data_nascimento?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null
  detalhes?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}


   
                                   
   

export type AnimalCountOutputType = {
  vacinas: number
  matches: number
}

export type AnimalCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  vacinas?: boolean | AnimalCountOutputTypeCountVacinasArgs
  matches?: boolean | AnimalCountOutputTypeCountMatchesArgs
}

   
                                       
   
export type AnimalCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                                   
     
  select?: Prisma.AnimalCountOutputTypeSelect<ExtArgs> | null
}

   
                                       
   
export type AnimalCountOutputTypeCountVacinasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AnimalVacinaWhereInput
}

   
                                       
   
export type AnimalCountOutputTypeCountMatchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.MatchWhereInput
}


export type AnimalSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal?: boolean
  raca?: boolean
  tipo?: boolean
  data_nascimento?: boolean
  detalhes?: boolean
  foto?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
  vacinas?: boolean | Prisma.Animal$vacinasArgs<ExtArgs>
  matches?: boolean | Prisma.Animal$matchesArgs<ExtArgs>
  _count?: boolean | Prisma.AnimalCountOutputTypeDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animal"]>

export type AnimalSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal?: boolean
  raca?: boolean
  tipo?: boolean
  data_nascimento?: boolean
  detalhes?: boolean
  foto?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animal"]>

export type AnimalSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal?: boolean
  raca?: boolean
  tipo?: boolean
  data_nascimento?: boolean
  detalhes?: boolean
  foto?: boolean
  id_instituicao?: boolean
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animal"]>

export type AnimalSelectScalar = {
  id_animal?: boolean
  raca?: boolean
  tipo?: boolean
  data_nascimento?: boolean
  detalhes?: boolean
  foto?: boolean
  id_instituicao?: boolean
}

export type AnimalOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_animal" | "raca" | "tipo" | "data_nascimento" | "detalhes" | "foto" | "id_instituicao", ExtArgs["result"]["animal"]>
export type AnimalInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
  vacinas?: boolean | Prisma.Animal$vacinasArgs<ExtArgs>
  matches?: boolean | Prisma.Animal$matchesArgs<ExtArgs>
  _count?: boolean | Prisma.AnimalCountOutputTypeDefaultArgs<ExtArgs>
}
export type AnimalIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
}
export type AnimalIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  instituicao?: boolean | Prisma.InstituicaoDefaultArgs<ExtArgs>
}

export type $AnimalPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Animal"
  objects: {
    instituicao: Prisma.$InstituicaoPayload<ExtArgs>
    vacinas: Prisma.$AnimalVacinaPayload<ExtArgs>[]
    matches: Prisma.$MatchPayload<ExtArgs>[]
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_animal: number
    raca: string | null
    tipo: string
    data_nascimento: Date | null
    detalhes: string | null
    foto: string | null
    id_instituicao: number
  }, ExtArgs["result"]["animal"]>
  composites: {}
}

export type AnimalGetPayload<S extends boolean | null | undefined | AnimalDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnimalPayload, S>

export type AnimalCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<AnimalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnimalCountAggregateInputType | true
  }

export interface AnimalDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Animal'], meta: { name: 'Animal' } }
     
                                                     
                                                                    
             
                      
                                                    
               
                                   
        
       
     
  findUnique<T extends AnimalFindUniqueArgs>(args: Prisma.SelectSubset<T, AnimalFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                        
                              
                                                                           
             
                      
                                                           
               
                                   
        
       
     
  findUniqueOrThrow<T extends AnimalFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnimalFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                   
                                                                              
                                                     
                                                                   
             
                      
                                                   
               
                                   
        
       
     
  findFirst<T extends AnimalFindFirstArgs>(args?: Prisma.SelectSubset<T, AnimalFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                     
                                                                               
                                                                              
                                                     
                                                                          
             
                      
                                                          
               
                                   
        
       
     
  findFirstOrThrow<T extends AnimalFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnimalFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                       
                                                                              
                                                     
                                                                                           
             
                       
                                                   
     
                            
                                                               
     
                                   
                                                                                                  
     
     
  findMany<T extends AnimalFindManyArgs>(args?: Prisma.SelectSubset<T, AnimalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                     
                                                                   
             
                         
                                                
              
                                       
        
       
     
     
  create<T extends AnimalCreateArgs>(args: Prisma.SelectSubset<T, AnimalCreateArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                         
                                                                           
             
                           
                                                    
              
                                 
        
       
         
     
  createMany<T extends AnimalCreateManyArgs>(args?: Prisma.SelectSubset<T, AnimalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                    
                                                                                    
             
                           
                                                             
              
                                 
        
       
     
                                                           
                                                                              
                                   
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends AnimalCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AnimalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                     
                                                                     
             
                         
                                                
               
                                           
        
       
     
     
  delete<T extends AnimalDeleteArgs>(args: Prisma.SelectSubset<T, AnimalDeleteArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                       
                                                                     
             
                         
                                                
               
                                   
         
              
                                 
        
       
     
     
  update<T extends AnimalUpdateArgs>(args: Prisma.SelectSubset<T, AnimalUpdateArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                 
                                                                                
             
                            
                                                       
               
                                   
        
       
     
     
  deleteMany<T extends AnimalDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnimalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                 
                                                                              
                                                     
                                                                               
             
                           
                                                    
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends AnimalUpdateManyArgs>(args: Prisma.SelectSubset<T, AnimalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                              
                                                                                    
             
                           
                                                             
               
                                   
         
              
                                 
        
       
     
                                                                   
                                                                              
                                   
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends AnimalUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AnimalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                 
                                                                             
             
                                 
                                                
                
                                       
         
                
                                                 
         
               
                                                           
        
       
     
  upsert<T extends AnimalUpsertArgs>(args: Prisma.SelectSubset<T, AnimalUpsertArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                 
                                                                              
                                                     
                                                                          
             
                                   
                                              
               
                                                           
        
       
     
  count<T extends AnimalCountArgs>(
    args?: Prisma.Subset<T, AnimalCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], AnimalCountAggregateOutputType>
      : number
  >

     
                                                               
                                                                              
                                                     
                                                                                                              
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends AnimalAggregateArgs>(args: Prisma.Subset<T, AnimalAggregateArgs>): Prisma.PrismaPromise<GetAnimalAggregateType<T>>

     
                     
                                                                              
                                                     
                                                          
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends AnimalGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: AnimalGroupByArgs['orderBy'] }
      : { orderBy?: AnimalGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, AnimalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnimalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                             
   
readonly fields: AnimalFieldRefs;
}

   
                                                               
                                        
                                                              
                                                        
   
export interface Prisma__AnimalClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  instituicao<T extends Prisma.InstituicaoDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.InstituicaoDefaultArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
  vacinas<T extends Prisma.Animal$vacinasArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Animal$vacinasArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
  matches<T extends Prisma.Animal$matchesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Animal$matchesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$MatchPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                             
   
export interface AnimalFieldRefs {
  readonly id_animal: Prisma.FieldRef<"Animal", 'Int'>
  readonly raca: Prisma.FieldRef<"Animal", 'String'>
  readonly tipo: Prisma.FieldRef<"Animal", 'String'>
  readonly data_nascimento: Prisma.FieldRef<"Animal", 'DateTime'>
  readonly detalhes: Prisma.FieldRef<"Animal", 'String'>
  readonly foto: Prisma.FieldRef<"Animal", 'String'>
  readonly id_instituicao: Prisma.FieldRef<"Animal", 'Int'>
}
    

                    
   
                    
   
export type AnimalFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.AnimalWhereUniqueInput
}

   
                           
   
export type AnimalFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.AnimalWhereUniqueInput
}

   
                   
   
export type AnimalFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                   
     
  where?: Prisma.AnimalWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                 
     
  cursor?: Prisma.AnimalWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[]
}

   
                          
   
export type AnimalFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                   
     
  where?: Prisma.AnimalWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                 
     
  cursor?: Prisma.AnimalWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[]
}

   
                  
   
export type AnimalFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                    
     
  where?: Prisma.AnimalWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[]
     
                                                                                                                        
     
                                           
     
  cursor?: Prisma.AnimalWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[]
}

   
                
   
export type AnimalCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                        
     
  data: Prisma.XOR<Prisma.AnimalCreateInput, Prisma.AnimalUncheckedCreateInput>
}

   
                    
   
export type AnimalCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                          
     
  data: Prisma.AnimalCreateManyInput | Prisma.AnimalCreateManyInput[]
  skipDuplicates?: boolean
}

   
                             
   
export type AnimalCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelectCreateManyAndReturn<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                          
     
  data: Prisma.AnimalCreateManyInput | Prisma.AnimalCreateManyInput[]
  skipDuplicates?: boolean
     
                                                 
     
  include?: Prisma.AnimalIncludeCreateManyAndReturn<ExtArgs> | null
}

   
                
   
export type AnimalUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                        
     
  data: Prisma.XOR<Prisma.AnimalUpdateInput, Prisma.AnimalUncheckedUpdateInput>
     
                                    
     
  where: Prisma.AnimalWhereUniqueInput
}

   
                    
   
export type AnimalUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                     
     
  data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.AnimalWhereInput
     
                                      
     
  limit?: number
}

   
                             
   
export type AnimalUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelectUpdateManyAndReturn<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                     
     
  data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.AnimalWhereInput
     
                                      
     
  limit?: number
     
                                                 
     
  include?: Prisma.AnimalIncludeUpdateManyAndReturn<ExtArgs> | null
}

   
                
   
export type AnimalUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                                                     
     
  where: Prisma.AnimalWhereUniqueInput
     
                                                                                                        
     
  create: Prisma.XOR<Prisma.AnimalCreateInput, Prisma.AnimalUncheckedCreateInput>
     
                                                                                               
     
  update: Prisma.XOR<Prisma.AnimalUpdateInput, Prisma.AnimalUncheckedUpdateInput>
}

   
                
   
export type AnimalDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.AnimalWhereUniqueInput
}

   
                    
   
export type AnimalDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                   
     
  where?: Prisma.AnimalWhereInput
     
                                      
     
  limit?: number
}

   
                 
   
export type Animal$vacinasArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
  where?: Prisma.AnimalVacinaWhereInput
  orderBy?: Prisma.AnimalVacinaOrderByWithRelationInput | Prisma.AnimalVacinaOrderByWithRelationInput[]
  cursor?: Prisma.AnimalVacinaWhereUniqueInput
  take?: number
  skip?: number
  distinct?: Prisma.AnimalVacinaScalarFieldEnum | Prisma.AnimalVacinaScalarFieldEnum[]
}

   
                 
   
export type Animal$matchesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                   
     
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

   
                        
   
export type AnimalDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.AnimalSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.AnimalOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalInclude<ExtArgs> | null
}
