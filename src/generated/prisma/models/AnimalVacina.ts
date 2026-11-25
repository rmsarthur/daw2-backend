
                                                                     
                    
                                        
               
  
                                                                    
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
                     
   
   
export type AnimalVacinaModel = runtime.Types.Result.DefaultSelection<Prisma.$AnimalVacinaPayload>

export type AggregateAnimalVacina = {
  _count: AnimalVacinaCountAggregateOutputType | null
  _avg: AnimalVacinaAvgAggregateOutputType | null
  _sum: AnimalVacinaSumAggregateOutputType | null
  _min: AnimalVacinaMinAggregateOutputType | null
  _max: AnimalVacinaMaxAggregateOutputType | null
}

export type AnimalVacinaAvgAggregateOutputType = {
  id_animal_vacina: number | null
  id_animal: number | null
  id_vacina: number | null
}

export type AnimalVacinaSumAggregateOutputType = {
  id_animal_vacina: number | null
  id_animal: number | null
  id_vacina: number | null
}

export type AnimalVacinaMinAggregateOutputType = {
  id_animal_vacina: number | null
  id_animal: number | null
  id_vacina: number | null
  data_aplicacao: Date | null
}

export type AnimalVacinaMaxAggregateOutputType = {
  id_animal_vacina: number | null
  id_animal: number | null
  id_vacina: number | null
  data_aplicacao: Date | null
}

export type AnimalVacinaCountAggregateOutputType = {
  id_animal_vacina: number
  id_animal: number
  id_vacina: number
  data_aplicacao: number
  _all: number
}


export type AnimalVacinaAvgAggregateInputType = {
  id_animal_vacina?: true
  id_animal?: true
  id_vacina?: true
}

export type AnimalVacinaSumAggregateInputType = {
  id_animal_vacina?: true
  id_animal?: true
  id_vacina?: true
}

export type AnimalVacinaMinAggregateInputType = {
  id_animal_vacina?: true
  id_animal?: true
  id_vacina?: true
  data_aplicacao?: true
}

export type AnimalVacinaMaxAggregateInputType = {
  id_animal_vacina?: true
  id_animal?: true
  id_vacina?: true
  data_aplicacao?: true
}

export type AnimalVacinaCountAggregateInputType = {
  id_animal_vacina?: true
  id_animal?: true
  id_vacina?: true
  data_aplicacao?: true
  _all?: true
}

export type AnimalVacinaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                            
     
  where?: Prisma.AnimalVacinaWhereInput
     
                                                                                              
     
                                                   
     
  orderBy?: Prisma.AnimalVacinaOrderByWithRelationInput | Prisma.AnimalVacinaOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.AnimalVacinaWhereUniqueInput
     
                                                                                                    
     
                                                             
     
  take?: number
     
                                                                                                    
     
                                      
     
  skip?: number
     
                                                                                                       
     
                                 
     
  _count?: true | AnimalVacinaCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: AnimalVacinaAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: AnimalVacinaSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: AnimalVacinaMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: AnimalVacinaMaxAggregateInputType
}

export type GetAnimalVacinaAggregateType<T extends AnimalVacinaAggregateArgs> = {
      [P in keyof T & keyof AggregateAnimalVacina]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateAnimalVacina[P]>
    : Prisma.GetScalarType<T[P], AggregateAnimalVacina[P]>
}




export type AnimalVacinaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AnimalVacinaWhereInput
  orderBy?: Prisma.AnimalVacinaOrderByWithAggregationInput | Prisma.AnimalVacinaOrderByWithAggregationInput[]
  by: Prisma.AnimalVacinaScalarFieldEnum[] | Prisma.AnimalVacinaScalarFieldEnum
  having?: Prisma.AnimalVacinaScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: AnimalVacinaCountAggregateInputType | true
  _avg?: AnimalVacinaAvgAggregateInputType
  _sum?: AnimalVacinaSumAggregateInputType
  _min?: AnimalVacinaMinAggregateInputType
  _max?: AnimalVacinaMaxAggregateInputType
}

export type AnimalVacinaGroupByOutputType = {
  id_animal_vacina: number
  id_animal: number
  id_vacina: number
  data_aplicacao: Date
  _count: AnimalVacinaCountAggregateOutputType | null
  _avg: AnimalVacinaAvgAggregateOutputType | null
  _sum: AnimalVacinaSumAggregateOutputType | null
  _min: AnimalVacinaMinAggregateOutputType | null
  _max: AnimalVacinaMaxAggregateOutputType | null
}

export type GetAnimalVacinaGroupByPayload<T extends AnimalVacinaGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<AnimalVacinaGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof AnimalVacinaGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], AnimalVacinaGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], AnimalVacinaGroupByOutputType[P]>
      }
    >
  >



export type AnimalVacinaWhereInput = {
  AND?: Prisma.AnimalVacinaWhereInput | Prisma.AnimalVacinaWhereInput[]
  OR?: Prisma.AnimalVacinaWhereInput[]
  NOT?: Prisma.AnimalVacinaWhereInput | Prisma.AnimalVacinaWhereInput[]
  id_animal_vacina?: Prisma.IntFilter<"AnimalVacina"> | number
  id_animal?: Prisma.IntFilter<"AnimalVacina"> | number
  id_vacina?: Prisma.IntFilter<"AnimalVacina"> | number
  data_aplicacao?: Prisma.DateTimeFilter<"AnimalVacina"> | Date | string
  animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>
  vacina?: Prisma.XOR<Prisma.VacinaScalarRelationFilter, Prisma.VacinaWhereInput>
}

export type AnimalVacinaOrderByWithRelationInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
  data_aplicacao?: Prisma.SortOrder
  animal?: Prisma.AnimalOrderByWithRelationInput
  vacina?: Prisma.VacinaOrderByWithRelationInput
}

export type AnimalVacinaWhereUniqueInput = Prisma.AtLeast<{
  id_animal_vacina?: number
  AND?: Prisma.AnimalVacinaWhereInput | Prisma.AnimalVacinaWhereInput[]
  OR?: Prisma.AnimalVacinaWhereInput[]
  NOT?: Prisma.AnimalVacinaWhereInput | Prisma.AnimalVacinaWhereInput[]
  id_animal?: Prisma.IntFilter<"AnimalVacina"> | number
  id_vacina?: Prisma.IntFilter<"AnimalVacina"> | number
  data_aplicacao?: Prisma.DateTimeFilter<"AnimalVacina"> | Date | string
  animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>
  vacina?: Prisma.XOR<Prisma.VacinaScalarRelationFilter, Prisma.VacinaWhereInput>
}, "id_animal_vacina">

export type AnimalVacinaOrderByWithAggregationInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
  data_aplicacao?: Prisma.SortOrder
  _count?: Prisma.AnimalVacinaCountOrderByAggregateInput
  _avg?: Prisma.AnimalVacinaAvgOrderByAggregateInput
  _max?: Prisma.AnimalVacinaMaxOrderByAggregateInput
  _min?: Prisma.AnimalVacinaMinOrderByAggregateInput
  _sum?: Prisma.AnimalVacinaSumOrderByAggregateInput
}

export type AnimalVacinaScalarWhereWithAggregatesInput = {
  AND?: Prisma.AnimalVacinaScalarWhereWithAggregatesInput | Prisma.AnimalVacinaScalarWhereWithAggregatesInput[]
  OR?: Prisma.AnimalVacinaScalarWhereWithAggregatesInput[]
  NOT?: Prisma.AnimalVacinaScalarWhereWithAggregatesInput | Prisma.AnimalVacinaScalarWhereWithAggregatesInput[]
  id_animal_vacina?: Prisma.IntWithAggregatesFilter<"AnimalVacina"> | number
  id_animal?: Prisma.IntWithAggregatesFilter<"AnimalVacina"> | number
  id_vacina?: Prisma.IntWithAggregatesFilter<"AnimalVacina"> | number
  data_aplicacao?: Prisma.DateTimeWithAggregatesFilter<"AnimalVacina"> | Date | string
}

export type AnimalVacinaCreateInput = {
  data_aplicacao: Date | string
  animal: Prisma.AnimalCreateNestedOneWithoutVacinasInput
  vacina: Prisma.VacinaCreateNestedOneWithoutAnimaisInput
}

export type AnimalVacinaUncheckedCreateInput = {
  id_animal_vacina?: number
  id_animal: number
  id_vacina: number
  data_aplicacao: Date | string
}

export type AnimalVacinaUpdateInput = {
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  animal?: Prisma.AnimalUpdateOneRequiredWithoutVacinasNestedInput
  vacina?: Prisma.VacinaUpdateOneRequiredWithoutAnimaisNestedInput
}

export type AnimalVacinaUncheckedUpdateInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaCreateManyInput = {
  id_animal_vacina?: number
  id_animal: number
  id_vacina: number
  data_aplicacao: Date | string
}

export type AnimalVacinaUpdateManyMutationInput = {
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaUncheckedUpdateManyInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaListRelationFilter = {
  every?: Prisma.AnimalVacinaWhereInput
  some?: Prisma.AnimalVacinaWhereInput
  none?: Prisma.AnimalVacinaWhereInput
}

export type AnimalVacinaOrderByRelationAggregateInput = {
  _count?: Prisma.SortOrder
}

export type AnimalVacinaCountOrderByAggregateInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
  data_aplicacao?: Prisma.SortOrder
}

export type AnimalVacinaAvgOrderByAggregateInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
}

export type AnimalVacinaMaxOrderByAggregateInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
  data_aplicacao?: Prisma.SortOrder
}

export type AnimalVacinaMinOrderByAggregateInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
  data_aplicacao?: Prisma.SortOrder
}

export type AnimalVacinaSumOrderByAggregateInput = {
  id_animal_vacina?: Prisma.SortOrder
  id_animal?: Prisma.SortOrder
  id_vacina?: Prisma.SortOrder
}

export type AnimalVacinaCreateNestedManyWithoutAnimalInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput> | Prisma.AnimalVacinaCreateWithoutAnimalInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput | Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput[]
  createMany?: Prisma.AnimalVacinaCreateManyAnimalInputEnvelope
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
}

export type AnimalVacinaUncheckedCreateNestedManyWithoutAnimalInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput> | Prisma.AnimalVacinaCreateWithoutAnimalInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput | Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput[]
  createMany?: Prisma.AnimalVacinaCreateManyAnimalInputEnvelope
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
}

export type AnimalVacinaUpdateManyWithoutAnimalNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput> | Prisma.AnimalVacinaCreateWithoutAnimalInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput | Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput[]
  upsert?: Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutAnimalInput | Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutAnimalInput[]
  createMany?: Prisma.AnimalVacinaCreateManyAnimalInputEnvelope
  set?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  disconnect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  delete?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  update?: Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutAnimalInput | Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutAnimalInput[]
  updateMany?: Prisma.AnimalVacinaUpdateManyWithWhereWithoutAnimalInput | Prisma.AnimalVacinaUpdateManyWithWhereWithoutAnimalInput[]
  deleteMany?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
}

export type AnimalVacinaUncheckedUpdateManyWithoutAnimalNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput> | Prisma.AnimalVacinaCreateWithoutAnimalInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput | Prisma.AnimalVacinaCreateOrConnectWithoutAnimalInput[]
  upsert?: Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutAnimalInput | Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutAnimalInput[]
  createMany?: Prisma.AnimalVacinaCreateManyAnimalInputEnvelope
  set?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  disconnect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  delete?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  update?: Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutAnimalInput | Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutAnimalInput[]
  updateMany?: Prisma.AnimalVacinaUpdateManyWithWhereWithoutAnimalInput | Prisma.AnimalVacinaUpdateManyWithWhereWithoutAnimalInput[]
  deleteMany?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
}

export type AnimalVacinaCreateNestedManyWithoutVacinaInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput> | Prisma.AnimalVacinaCreateWithoutVacinaInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput | Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput[]
  createMany?: Prisma.AnimalVacinaCreateManyVacinaInputEnvelope
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
}

export type AnimalVacinaUncheckedCreateNestedManyWithoutVacinaInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput> | Prisma.AnimalVacinaCreateWithoutVacinaInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput | Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput[]
  createMany?: Prisma.AnimalVacinaCreateManyVacinaInputEnvelope
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
}

export type AnimalVacinaUpdateManyWithoutVacinaNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput> | Prisma.AnimalVacinaCreateWithoutVacinaInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput | Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput[]
  upsert?: Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutVacinaInput | Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutVacinaInput[]
  createMany?: Prisma.AnimalVacinaCreateManyVacinaInputEnvelope
  set?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  disconnect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  delete?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  update?: Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutVacinaInput | Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutVacinaInput[]
  updateMany?: Prisma.AnimalVacinaUpdateManyWithWhereWithoutVacinaInput | Prisma.AnimalVacinaUpdateManyWithWhereWithoutVacinaInput[]
  deleteMany?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
}

export type AnimalVacinaUncheckedUpdateManyWithoutVacinaNestedInput = {
  create?: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput> | Prisma.AnimalVacinaCreateWithoutVacinaInput[] | Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput[]
  connectOrCreate?: Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput | Prisma.AnimalVacinaCreateOrConnectWithoutVacinaInput[]
  upsert?: Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutVacinaInput | Prisma.AnimalVacinaUpsertWithWhereUniqueWithoutVacinaInput[]
  createMany?: Prisma.AnimalVacinaCreateManyVacinaInputEnvelope
  set?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  disconnect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  delete?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  connect?: Prisma.AnimalVacinaWhereUniqueInput | Prisma.AnimalVacinaWhereUniqueInput[]
  update?: Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutVacinaInput | Prisma.AnimalVacinaUpdateWithWhereUniqueWithoutVacinaInput[]
  updateMany?: Prisma.AnimalVacinaUpdateManyWithWhereWithoutVacinaInput | Prisma.AnimalVacinaUpdateManyWithWhereWithoutVacinaInput[]
  deleteMany?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
}

export type DateTimeFieldUpdateOperationsInput = {
  set?: Date | string
}

export type AnimalVacinaCreateWithoutAnimalInput = {
  data_aplicacao: Date | string
  vacina: Prisma.VacinaCreateNestedOneWithoutAnimaisInput
}

export type AnimalVacinaUncheckedCreateWithoutAnimalInput = {
  id_animal_vacina?: number
  id_vacina: number
  data_aplicacao: Date | string
}

export type AnimalVacinaCreateOrConnectWithoutAnimalInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  create: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput>
}

export type AnimalVacinaCreateManyAnimalInputEnvelope = {
  data: Prisma.AnimalVacinaCreateManyAnimalInput | Prisma.AnimalVacinaCreateManyAnimalInput[]
  skipDuplicates?: boolean
}

export type AnimalVacinaUpsertWithWhereUniqueWithoutAnimalInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  update: Prisma.XOR<Prisma.AnimalVacinaUpdateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedUpdateWithoutAnimalInput>
  create: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedCreateWithoutAnimalInput>
}

export type AnimalVacinaUpdateWithWhereUniqueWithoutAnimalInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateWithoutAnimalInput, Prisma.AnimalVacinaUncheckedUpdateWithoutAnimalInput>
}

export type AnimalVacinaUpdateManyWithWhereWithoutAnimalInput = {
  where: Prisma.AnimalVacinaScalarWhereInput
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateManyMutationInput, Prisma.AnimalVacinaUncheckedUpdateManyWithoutAnimalInput>
}

export type AnimalVacinaScalarWhereInput = {
  AND?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
  OR?: Prisma.AnimalVacinaScalarWhereInput[]
  NOT?: Prisma.AnimalVacinaScalarWhereInput | Prisma.AnimalVacinaScalarWhereInput[]
  id_animal_vacina?: Prisma.IntFilter<"AnimalVacina"> | number
  id_animal?: Prisma.IntFilter<"AnimalVacina"> | number
  id_vacina?: Prisma.IntFilter<"AnimalVacina"> | number
  data_aplicacao?: Prisma.DateTimeFilter<"AnimalVacina"> | Date | string
}

export type AnimalVacinaCreateWithoutVacinaInput = {
  data_aplicacao: Date | string
  animal: Prisma.AnimalCreateNestedOneWithoutVacinasInput
}

export type AnimalVacinaUncheckedCreateWithoutVacinaInput = {
  id_animal_vacina?: number
  id_animal: number
  data_aplicacao: Date | string
}

export type AnimalVacinaCreateOrConnectWithoutVacinaInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  create: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput>
}

export type AnimalVacinaCreateManyVacinaInputEnvelope = {
  data: Prisma.AnimalVacinaCreateManyVacinaInput | Prisma.AnimalVacinaCreateManyVacinaInput[]
  skipDuplicates?: boolean
}

export type AnimalVacinaUpsertWithWhereUniqueWithoutVacinaInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  update: Prisma.XOR<Prisma.AnimalVacinaUpdateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedUpdateWithoutVacinaInput>
  create: Prisma.XOR<Prisma.AnimalVacinaCreateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedCreateWithoutVacinaInput>
}

export type AnimalVacinaUpdateWithWhereUniqueWithoutVacinaInput = {
  where: Prisma.AnimalVacinaWhereUniqueInput
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateWithoutVacinaInput, Prisma.AnimalVacinaUncheckedUpdateWithoutVacinaInput>
}

export type AnimalVacinaUpdateManyWithWhereWithoutVacinaInput = {
  where: Prisma.AnimalVacinaScalarWhereInput
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateManyMutationInput, Prisma.AnimalVacinaUncheckedUpdateManyWithoutVacinaInput>
}

export type AnimalVacinaCreateManyAnimalInput = {
  id_animal_vacina?: number
  id_vacina: number
  data_aplicacao: Date | string
}

export type AnimalVacinaUpdateWithoutAnimalInput = {
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  vacina?: Prisma.VacinaUpdateOneRequiredWithoutAnimaisNestedInput
}

export type AnimalVacinaUncheckedUpdateWithoutAnimalInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaUncheckedUpdateManyWithoutAnimalInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaCreateManyVacinaInput = {
  id_animal_vacina?: number
  id_animal: number
  data_aplicacao: Date | string
}

export type AnimalVacinaUpdateWithoutVacinaInput = {
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
  animal?: Prisma.AnimalUpdateOneRequiredWithoutVacinasNestedInput
}

export type AnimalVacinaUncheckedUpdateWithoutVacinaInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}

export type AnimalVacinaUncheckedUpdateManyWithoutVacinaInput = {
  id_animal_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  id_animal?: Prisma.IntFieldUpdateOperationsInput | number
  data_aplicacao?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string
}



export type AnimalVacinaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal_vacina?: boolean
  id_animal?: boolean
  id_vacina?: boolean
  data_aplicacao?: boolean
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animalVacina"]>

export type AnimalVacinaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal_vacina?: boolean
  id_animal?: boolean
  id_vacina?: boolean
  data_aplicacao?: boolean
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animalVacina"]>

export type AnimalVacinaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_animal_vacina?: boolean
  id_animal?: boolean
  id_vacina?: boolean
  data_aplicacao?: boolean
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}, ExtArgs["result"]["animalVacina"]>

export type AnimalVacinaSelectScalar = {
  id_animal_vacina?: boolean
  id_animal?: boolean
  id_vacina?: boolean
  data_aplicacao?: boolean
}

export type AnimalVacinaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_animal_vacina" | "id_animal" | "id_vacina" | "data_aplicacao", ExtArgs["result"]["animalVacina"]>
export type AnimalVacinaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}
export type AnimalVacinaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}
export type AnimalVacinaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>
  vacina?: boolean | Prisma.VacinaDefaultArgs<ExtArgs>
}

export type $AnimalVacinaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "AnimalVacina"
  objects: {
    animal: Prisma.$AnimalPayload<ExtArgs>
    vacina: Prisma.$VacinaPayload<ExtArgs>
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_animal_vacina: number
    id_animal: number
    id_vacina: number
    data_aplicacao: Date
  }, ExtArgs["result"]["animalVacina"]>
  composites: {}
}

export type AnimalVacinaGetPayload<S extends boolean | null | undefined | AnimalVacinaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload, S>

export type AnimalVacinaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<AnimalVacinaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnimalVacinaCountAggregateInputType | true
  }

export interface AnimalVacinaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['AnimalVacina'], meta: { name: 'AnimalVacina' } }
     
                                                           
                                                                                
             
                            
                                                                
               
                                   
        
       
     
  findUnique<T extends AnimalVacinaFindUniqueArgs>(args: Prisma.SelectSubset<T, AnimalVacinaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                              
                              
                                                                                       
             
                            
                                                                       
               
                                   
        
       
     
  findUniqueOrThrow<T extends AnimalVacinaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnimalVacinaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                         
                                                                              
                                                     
                                                                               
             
                            
                                                               
               
                                   
        
       
     
  findFirst<T extends AnimalVacinaFindFirstArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                           
                                                                               
                                                                              
                                                     
                                                                                      
             
                            
                                                                      
               
                                   
        
       
     
  findFirstOrThrow<T extends AnimalVacinaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                             
                                                                              
                                                     
                                                                                                 
             
                             
                                                               
     
                                  
                                                                           
     
                                          
                                                                                                                            
     
     
  findMany<T extends AnimalVacinaFindManyArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                           
                                                                               
             
                               
                                                            
              
                                             
        
       
     
     
  create<T extends AnimalVacinaCreateArgs>(args: Prisma.SelectSubset<T, AnimalVacinaCreateArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                               
                                                                                       
             
                                 
                                                                
              
                                 
        
       
         
     
  createMany<T extends AnimalVacinaCreateManyArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                          
                                                                                                
             
                                 
                                                                         
              
                                 
        
       
     
                                                                        
                                                                                                 
                                          
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends AnimalVacinaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                           
                                                                                 
             
                               
                                                            
               
                                                 
        
       
     
     
  delete<T extends AnimalVacinaDeleteArgs>(args: Prisma.SelectSubset<T, AnimalVacinaDeleteArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                             
                                                                                 
             
                               
                                                            
               
                                   
         
              
                                 
        
       
     
     
  update<T extends AnimalVacinaUpdateArgs>(args: Prisma.SelectSubset<T, AnimalVacinaUpdateArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                       
                                                                                            
             
                                  
                                                             
               
                                   
        
       
     
     
  deleteMany<T extends AnimalVacinaDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnimalVacinaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                       
                                                                              
                                                     
                                                                                     
             
                                 
                                                                
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends AnimalVacinaUpdateManyArgs>(args: Prisma.SelectSubset<T, AnimalVacinaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                                    
                                                                                                
             
                                 
                                                                         
               
                                   
         
              
                                 
        
       
     
                                                                                
                                                                                                 
                                          
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends AnimalVacinaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AnimalVacinaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                       
                                                                                         
             
                                       
                                                            
                
                                             
         
                
                                                 
         
               
                                                                 
        
       
     
  upsert<T extends AnimalVacinaUpsertArgs>(args: Prisma.SelectSubset<T, AnimalVacinaUpsertArgs<ExtArgs>>): Prisma.Prisma__AnimalVacinaClient<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                       
                                                                              
                                                     
                                                                                      
             
                                         
                                                    
               
                                                                 
        
       
     
  count<T extends AnimalVacinaCountArgs>(
    args?: Prisma.Subset<T, AnimalVacinaCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], AnimalVacinaCountAggregateOutputType>
      : number
  >

     
                                                                     
                                                                              
                                                     
                                                                                                                    
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends AnimalVacinaAggregateArgs>(args: Prisma.Subset<T, AnimalVacinaAggregateArgs>): Prisma.PrismaPromise<GetAnimalVacinaAggregateType<T>>

     
                           
                                                                              
                                                     
                                                                
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends AnimalVacinaGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: AnimalVacinaGroupByArgs['orderBy'] }
      : { orderBy?: AnimalVacinaGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, AnimalVacinaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnimalVacinaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                                   
   
readonly fields: AnimalVacinaFieldRefs;
}

   
                                                                     
                                        
                                                              
                                                        
   
export interface Prisma__AnimalVacinaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  animal<T extends Prisma.AnimalDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AnimalDefaultArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
  vacina<T extends Prisma.VacinaDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.VacinaDefaultArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                                   
   
export interface AnimalVacinaFieldRefs {
  readonly id_animal_vacina: Prisma.FieldRef<"AnimalVacina", 'Int'>
  readonly id_animal: Prisma.FieldRef<"AnimalVacina", 'Int'>
  readonly id_vacina: Prisma.FieldRef<"AnimalVacina", 'Int'>
  readonly data_aplicacao: Prisma.FieldRef<"AnimalVacina", 'DateTime'>
}
    

                    
   
                          
   
export type AnimalVacinaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                         
     
  where: Prisma.AnimalVacinaWhereUniqueInput
}

   
                                 
   
export type AnimalVacinaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                         
     
  where: Prisma.AnimalVacinaWhereUniqueInput
}

   
                         
   
export type AnimalVacinaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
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

   
                                
   
export type AnimalVacinaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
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

   
                        
   
export type AnimalVacinaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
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

   
                      
   
export type AnimalVacinaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                              
     
  data: Prisma.XOR<Prisma.AnimalVacinaCreateInput, Prisma.AnimalVacinaUncheckedCreateInput>
}

   
                          
   
export type AnimalVacinaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                
     
  data: Prisma.AnimalVacinaCreateManyInput | Prisma.AnimalVacinaCreateManyInput[]
  skipDuplicates?: boolean
}

   
                                   
   
export type AnimalVacinaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelectCreateManyAndReturn<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                
     
  data: Prisma.AnimalVacinaCreateManyInput | Prisma.AnimalVacinaCreateManyInput[]
  skipDuplicates?: boolean
     
                                                 
     
  include?: Prisma.AnimalVacinaIncludeCreateManyAndReturn<ExtArgs> | null
}

   
                      
   
export type AnimalVacinaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                              
     
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateInput, Prisma.AnimalVacinaUncheckedUpdateInput>
     
                                          
     
  where: Prisma.AnimalVacinaWhereUniqueInput
}

   
                          
   
export type AnimalVacinaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                           
     
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateManyMutationInput, Prisma.AnimalVacinaUncheckedUpdateManyInput>
     
                                         
     
  where?: Prisma.AnimalVacinaWhereInput
     
                                            
     
  limit?: number
}

   
                                   
   
export type AnimalVacinaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelectUpdateManyAndReturn<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                           
     
  data: Prisma.XOR<Prisma.AnimalVacinaUpdateManyMutationInput, Prisma.AnimalVacinaUncheckedUpdateManyInput>
     
                                         
     
  where?: Prisma.AnimalVacinaWhereInput
     
                                            
     
  limit?: number
     
                                                 
     
  include?: Prisma.AnimalVacinaIncludeUpdateManyAndReturn<ExtArgs> | null
}

   
                      
   
export type AnimalVacinaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                                                           
     
  where: Prisma.AnimalVacinaWhereUniqueInput
     
                                                                                                                    
     
  create: Prisma.XOR<Prisma.AnimalVacinaCreateInput, Prisma.AnimalVacinaUncheckedCreateInput>
     
                                                                                                     
     
  update: Prisma.XOR<Prisma.AnimalVacinaUpdateInput, Prisma.AnimalVacinaUncheckedUpdateInput>
}

   
                      
   
export type AnimalVacinaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
     
                                         
     
  where: Prisma.AnimalVacinaWhereUniqueInput
}

   
                          
   
export type AnimalVacinaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                         
     
  where?: Prisma.AnimalVacinaWhereInput
     
                                            
     
  limit?: number
}

   
                              
   
export type AnimalVacinaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
  select?: Prisma.AnimalVacinaSelect<ExtArgs> | null
     
                                               
     
  omit?: Prisma.AnimalVacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.AnimalVacinaInclude<ExtArgs> | null
}
