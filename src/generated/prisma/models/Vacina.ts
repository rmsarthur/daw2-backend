
                                                                     
                    
                                        
               
  
                                                              
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
               
   
   
export type VacinaModel = runtime.Types.Result.DefaultSelection<Prisma.$VacinaPayload>

export type AggregateVacina = {
  _count: VacinaCountAggregateOutputType | null
  _avg: VacinaAvgAggregateOutputType | null
  _sum: VacinaSumAggregateOutputType | null
  _min: VacinaMinAggregateOutputType | null
  _max: VacinaMaxAggregateOutputType | null
}

export type VacinaAvgAggregateOutputType = {
  id_vacina: number | null
}

export type VacinaSumAggregateOutputType = {
  id_vacina: number | null
}

export type VacinaMinAggregateOutputType = {
  id_vacina: number | null
  nome: string | null
}

export type VacinaMaxAggregateOutputType = {
  id_vacina: number | null
  nome: string | null
}

export type VacinaCountAggregateOutputType = {
  id_vacina: number
  nome: number
  _all: number
}


export type VacinaAvgAggregateInputType = {
  id_vacina?: true
}

export type VacinaSumAggregateInputType = {
  id_vacina?: true
}

export type VacinaMinAggregateInputType = {
  id_vacina?: true
  nome?: true
}

export type VacinaMaxAggregateInputType = {
  id_vacina?: true
  nome?: true
}

export type VacinaCountAggregateInputType = {
  id_vacina?: true
  nome?: true
  _all?: true
}

export type VacinaAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                      
     
  where?: Prisma.VacinaWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.VacinaOrderByWithRelationInput | Prisma.VacinaOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.VacinaWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                       
     
                           
     
  _count?: true | VacinaCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: VacinaAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: VacinaSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: VacinaMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: VacinaMaxAggregateInputType
}

export type GetVacinaAggregateType<T extends VacinaAggregateArgs> = {
      [P in keyof T & keyof AggregateVacina]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateVacina[P]>
    : Prisma.GetScalarType<T[P], AggregateVacina[P]>
}




export type VacinaGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.VacinaWhereInput
  orderBy?: Prisma.VacinaOrderByWithAggregationInput | Prisma.VacinaOrderByWithAggregationInput[]
  by: Prisma.VacinaScalarFieldEnum[] | Prisma.VacinaScalarFieldEnum
  having?: Prisma.VacinaScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: VacinaCountAggregateInputType | true
  _avg?: VacinaAvgAggregateInputType
  _sum?: VacinaSumAggregateInputType
  _min?: VacinaMinAggregateInputType
  _max?: VacinaMaxAggregateInputType
}

export type VacinaGroupByOutputType = {
  id_vacina: number
  nome: string
  _count: VacinaCountAggregateOutputType | null
  _avg: VacinaAvgAggregateOutputType | null
  _sum: VacinaSumAggregateOutputType | null
  _min: VacinaMinAggregateOutputType | null
  _max: VacinaMaxAggregateOutputType | null
}

export type GetVacinaGroupByPayload<T extends VacinaGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<VacinaGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof VacinaGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], VacinaGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], VacinaGroupByOutputType[P]>
      }
    >
  >



export type VacinaWhereInput = {
  AND?: Prisma.VacinaWhereInput | Prisma.VacinaWhereInput[]
  OR?: Prisma.VacinaWhereInput[]
  NOT?: Prisma.VacinaWhereInput | Prisma.VacinaWhereInput[]
  id_vacina?: Prisma.IntFilter<"Vacina"> | number
  nome?: Prisma.StringFilter<"Vacina"> | string
  animais?: Prisma.AnimalVacinaListRelationFilter
}

export type VacinaOrderByWithRelationInput = {
  id_vacina?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  animais?: Prisma.AnimalVacinaOrderByRelationAggregateInput
}

export type VacinaWhereUniqueInput = Prisma.AtLeast<{
  id_vacina?: number
  AND?: Prisma.VacinaWhereInput | Prisma.VacinaWhereInput[]
  OR?: Prisma.VacinaWhereInput[]
  NOT?: Prisma.VacinaWhereInput | Prisma.VacinaWhereInput[]
  nome?: Prisma.StringFilter<"Vacina"> | string
  animais?: Prisma.AnimalVacinaListRelationFilter
}, "id_vacina">

export type VacinaOrderByWithAggregationInput = {
  id_vacina?: Prisma.SortOrder
  nome?: Prisma.SortOrder
  _count?: Prisma.VacinaCountOrderByAggregateInput
  _avg?: Prisma.VacinaAvgOrderByAggregateInput
  _max?: Prisma.VacinaMaxOrderByAggregateInput
  _min?: Prisma.VacinaMinOrderByAggregateInput
  _sum?: Prisma.VacinaSumOrderByAggregateInput
}

export type VacinaScalarWhereWithAggregatesInput = {
  AND?: Prisma.VacinaScalarWhereWithAggregatesInput | Prisma.VacinaScalarWhereWithAggregatesInput[]
  OR?: Prisma.VacinaScalarWhereWithAggregatesInput[]
  NOT?: Prisma.VacinaScalarWhereWithAggregatesInput | Prisma.VacinaScalarWhereWithAggregatesInput[]
  id_vacina?: Prisma.IntWithAggregatesFilter<"Vacina"> | number
  nome?: Prisma.StringWithAggregatesFilter<"Vacina"> | string
}

export type VacinaCreateInput = {
  nome: string
  animais?: Prisma.AnimalVacinaCreateNestedManyWithoutVacinaInput
}

export type VacinaUncheckedCreateInput = {
  id_vacina?: number
  nome: string
  animais?: Prisma.AnimalVacinaUncheckedCreateNestedManyWithoutVacinaInput
}

export type VacinaUpdateInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  animais?: Prisma.AnimalVacinaUpdateManyWithoutVacinaNestedInput
}

export type VacinaUncheckedUpdateInput = {
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
  animais?: Prisma.AnimalVacinaUncheckedUpdateManyWithoutVacinaNestedInput
}

export type VacinaCreateManyInput = {
  id_vacina?: number
  nome: string
}

export type VacinaUpdateManyMutationInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
}

export type VacinaUncheckedUpdateManyInput = {
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
}

export type VacinaCountOrderByAggregateInput = {
  id_vacina?: Prisma.SortOrder
  nome?: Prisma.SortOrder
}

export type VacinaAvgOrderByAggregateInput = {
  id_vacina?: Prisma.SortOrder
}

export type VacinaMaxOrderByAggregateInput = {
  id_vacina?: Prisma.SortOrder
  nome?: Prisma.SortOrder
}

export type VacinaMinOrderByAggregateInput = {
  id_vacina?: Prisma.SortOrder
  nome?: Prisma.SortOrder
}

export type VacinaSumOrderByAggregateInput = {
  id_vacina?: Prisma.SortOrder
}

export type VacinaScalarRelationFilter = {
  is?: Prisma.VacinaWhereInput
  isNot?: Prisma.VacinaWhereInput
}

export type VacinaCreateNestedOneWithoutAnimaisInput = {
  create?: Prisma.XOR<Prisma.VacinaCreateWithoutAnimaisInput, Prisma.VacinaUncheckedCreateWithoutAnimaisInput>
  connectOrCreate?: Prisma.VacinaCreateOrConnectWithoutAnimaisInput
  connect?: Prisma.VacinaWhereUniqueInput
}

export type VacinaUpdateOneRequiredWithoutAnimaisNestedInput = {
  create?: Prisma.XOR<Prisma.VacinaCreateWithoutAnimaisInput, Prisma.VacinaUncheckedCreateWithoutAnimaisInput>
  connectOrCreate?: Prisma.VacinaCreateOrConnectWithoutAnimaisInput
  upsert?: Prisma.VacinaUpsertWithoutAnimaisInput
  connect?: Prisma.VacinaWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.VacinaUpdateToOneWithWhereWithoutAnimaisInput, Prisma.VacinaUpdateWithoutAnimaisInput>, Prisma.VacinaUncheckedUpdateWithoutAnimaisInput>
}

export type VacinaCreateWithoutAnimaisInput = {
  nome: string
}

export type VacinaUncheckedCreateWithoutAnimaisInput = {
  id_vacina?: number
  nome: string
}

export type VacinaCreateOrConnectWithoutAnimaisInput = {
  where: Prisma.VacinaWhereUniqueInput
  create: Prisma.XOR<Prisma.VacinaCreateWithoutAnimaisInput, Prisma.VacinaUncheckedCreateWithoutAnimaisInput>
}

export type VacinaUpsertWithoutAnimaisInput = {
  update: Prisma.XOR<Prisma.VacinaUpdateWithoutAnimaisInput, Prisma.VacinaUncheckedUpdateWithoutAnimaisInput>
  create: Prisma.XOR<Prisma.VacinaCreateWithoutAnimaisInput, Prisma.VacinaUncheckedCreateWithoutAnimaisInput>
  where?: Prisma.VacinaWhereInput
}

export type VacinaUpdateToOneWithWhereWithoutAnimaisInput = {
  where?: Prisma.VacinaWhereInput
  data: Prisma.XOR<Prisma.VacinaUpdateWithoutAnimaisInput, Prisma.VacinaUncheckedUpdateWithoutAnimaisInput>
}

export type VacinaUpdateWithoutAnimaisInput = {
  nome?: Prisma.StringFieldUpdateOperationsInput | string
}

export type VacinaUncheckedUpdateWithoutAnimaisInput = {
  id_vacina?: Prisma.IntFieldUpdateOperationsInput | number
  nome?: Prisma.StringFieldUpdateOperationsInput | string
}


   
                                   
   

export type VacinaCountOutputType = {
  animais: number
}

export type VacinaCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animais?: boolean | VacinaCountOutputTypeCountAnimaisArgs
}

   
                                       
   
export type VacinaCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                                   
     
  select?: Prisma.VacinaCountOutputTypeSelect<ExtArgs> | null
}

   
                                       
   
export type VacinaCountOutputTypeCountAnimaisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AnimalVacinaWhereInput
}


export type VacinaSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_vacina?: boolean
  nome?: boolean
  animais?: boolean | Prisma.Vacina$animaisArgs<ExtArgs>
  _count?: boolean | Prisma.VacinaCountOutputTypeDefaultArgs<ExtArgs>
}, ExtArgs["result"]["vacina"]>

export type VacinaSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_vacina?: boolean
  nome?: boolean
}, ExtArgs["result"]["vacina"]>

export type VacinaSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_vacina?: boolean
  nome?: boolean
}, ExtArgs["result"]["vacina"]>

export type VacinaSelectScalar = {
  id_vacina?: boolean
  nome?: boolean
}

export type VacinaOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_vacina" | "nome", ExtArgs["result"]["vacina"]>
export type VacinaInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animais?: boolean | Prisma.Vacina$animaisArgs<ExtArgs>
  _count?: boolean | Prisma.VacinaCountOutputTypeDefaultArgs<ExtArgs>
}
export type VacinaIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {}
export type VacinaIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {}

export type $VacinaPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Vacina"
  objects: {
    animais: Prisma.$AnimalVacinaPayload<ExtArgs>[]
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_vacina: number
    nome: string
  }, ExtArgs["result"]["vacina"]>
  composites: {}
}

export type VacinaGetPayload<S extends boolean | null | undefined | VacinaDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$VacinaPayload, S>

export type VacinaCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<VacinaFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: VacinaCountAggregateInputType | true
  }

export interface VacinaDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Vacina'], meta: { name: 'Vacina' } }
     
                                                     
                                                                    
             
                      
                                                    
               
                                   
        
       
     
  findUnique<T extends VacinaFindUniqueArgs>(args: Prisma.SelectSubset<T, VacinaFindUniqueArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                        
                              
                                                                           
             
                      
                                                           
               
                                   
        
       
     
  findUniqueOrThrow<T extends VacinaFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, VacinaFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                   
                                                                              
                                                     
                                                                   
             
                      
                                                   
               
                                   
        
       
     
  findFirst<T extends VacinaFindFirstArgs>(args?: Prisma.SelectSubset<T, VacinaFindFirstArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                     
                                                                               
                                                                              
                                                     
                                                                          
             
                      
                                                          
               
                                   
        
       
     
  findFirstOrThrow<T extends VacinaFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, VacinaFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                       
                                                                              
                                                     
                                                                                           
             
                       
                                                   
     
                            
                                                               
     
                                   
                                                                                                  
     
     
  findMany<T extends VacinaFindManyArgs>(args?: Prisma.SelectSubset<T, VacinaFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                     
                                                                   
             
                         
                                                
              
                                       
        
       
     
     
  create<T extends VacinaCreateArgs>(args: Prisma.SelectSubset<T, VacinaCreateArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                         
                                                                           
             
                           
                                                    
              
                                 
        
       
         
     
  createMany<T extends VacinaCreateManyArgs>(args?: Prisma.SelectSubset<T, VacinaCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                    
                                                                                    
             
                           
                                                             
              
                                 
        
       
     
                                                           
                                                                              
                                   
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends VacinaCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, VacinaCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                     
                                                                     
             
                         
                                                
               
                                           
        
       
     
     
  delete<T extends VacinaDeleteArgs>(args: Prisma.SelectSubset<T, VacinaDeleteArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                       
                                                                     
             
                         
                                                
               
                                   
         
              
                                 
        
       
     
     
  update<T extends VacinaUpdateArgs>(args: Prisma.SelectSubset<T, VacinaUpdateArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                 
                                                                                
             
                            
                                                       
               
                                   
        
       
     
     
  deleteMany<T extends VacinaDeleteManyArgs>(args?: Prisma.SelectSubset<T, VacinaDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                 
                                                                              
                                                     
                                                                               
             
                           
                                                    
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends VacinaUpdateManyArgs>(args: Prisma.SelectSubset<T, VacinaUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                              
                                                                                    
             
                           
                                                             
               
                                   
         
              
                                 
        
       
     
                                                                   
                                                                              
                                   
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends VacinaUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, VacinaUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                 
                                                                             
             
                                 
                                                
                
                                       
         
                
                                                 
         
               
                                                           
        
       
     
  upsert<T extends VacinaUpsertArgs>(args: Prisma.SelectSubset<T, VacinaUpsertArgs<ExtArgs>>): Prisma.Prisma__VacinaClient<runtime.Types.Result.GetResult<Prisma.$VacinaPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                 
                                                                              
                                                     
                                                                          
             
                                   
                                              
               
                                                           
        
       
     
  count<T extends VacinaCountArgs>(
    args?: Prisma.Subset<T, VacinaCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], VacinaCountAggregateOutputType>
      : number
  >

     
                                                               
                                                                              
                                                     
                                                                                                              
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends VacinaAggregateArgs>(args: Prisma.Subset<T, VacinaAggregateArgs>): Prisma.PrismaPromise<GetVacinaAggregateType<T>>

     
                     
                                                                              
                                                     
                                                          
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends VacinaGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: VacinaGroupByArgs['orderBy'] }
      : { orderBy?: VacinaGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, VacinaGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetVacinaGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                             
   
readonly fields: VacinaFieldRefs;
}

   
                                                               
                                        
                                                              
                                                        
   
export interface Prisma__VacinaClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  animais<T extends Prisma.Vacina$animaisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Vacina$animaisArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalVacinaPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                             
   
export interface VacinaFieldRefs {
  readonly id_vacina: Prisma.FieldRef<"Vacina", 'Int'>
  readonly nome: Prisma.FieldRef<"Vacina", 'String'>
}
    

                    
   
                    
   
export type VacinaFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.VacinaWhereUniqueInput
}

   
                           
   
export type VacinaFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.VacinaWhereUniqueInput
}

   
                   
   
export type VacinaFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                   
     
  where?: Prisma.VacinaWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.VacinaOrderByWithRelationInput | Prisma.VacinaOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                 
     
  cursor?: Prisma.VacinaWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.VacinaScalarFieldEnum | Prisma.VacinaScalarFieldEnum[]
}

   
                          
   
export type VacinaFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                   
     
  where?: Prisma.VacinaWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.VacinaOrderByWithRelationInput | Prisma.VacinaOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                 
     
  cursor?: Prisma.VacinaWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.VacinaScalarFieldEnum | Prisma.VacinaScalarFieldEnum[]
}

   
                  
   
export type VacinaFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                    
     
  where?: Prisma.VacinaWhereInput
     
                                                                                              
     
                                             
     
  orderBy?: Prisma.VacinaOrderByWithRelationInput | Prisma.VacinaOrderByWithRelationInput[]
     
                                                                                                                        
     
                                           
     
  cursor?: Prisma.VacinaWhereUniqueInput
     
                                                                                                    
     
                                                       
     
  take?: number
     
                                                                                                    
     
                                
     
  skip?: number
     
                                                                                                
     
                                              
     
  distinct?: Prisma.VacinaScalarFieldEnum | Prisma.VacinaScalarFieldEnum[]
}

   
                
   
export type VacinaCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                        
     
  data: Prisma.XOR<Prisma.VacinaCreateInput, Prisma.VacinaUncheckedCreateInput>
}

   
                    
   
export type VacinaCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                          
     
  data: Prisma.VacinaCreateManyInput | Prisma.VacinaCreateManyInput[]
  skipDuplicates?: boolean
}

   
                             
   
export type VacinaCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelectCreateManyAndReturn<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                          
     
  data: Prisma.VacinaCreateManyInput | Prisma.VacinaCreateManyInput[]
  skipDuplicates?: boolean
}

   
                
   
export type VacinaUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                        
     
  data: Prisma.XOR<Prisma.VacinaUpdateInput, Prisma.VacinaUncheckedUpdateInput>
     
                                    
     
  where: Prisma.VacinaWhereUniqueInput
}

   
                    
   
export type VacinaUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                     
     
  data: Prisma.XOR<Prisma.VacinaUpdateManyMutationInput, Prisma.VacinaUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.VacinaWhereInput
     
                                      
     
  limit?: number
}

   
                             
   
export type VacinaUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelectUpdateManyAndReturn<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                     
     
  data: Prisma.XOR<Prisma.VacinaUpdateManyMutationInput, Prisma.VacinaUncheckedUpdateManyInput>
     
                                   
     
  where?: Prisma.VacinaWhereInput
     
                                      
     
  limit?: number
}

   
                
   
export type VacinaUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                                                     
     
  where: Prisma.VacinaWhereUniqueInput
     
                                                                                                        
     
  create: Prisma.XOR<Prisma.VacinaCreateInput, Prisma.VacinaUncheckedCreateInput>
     
                                                                                               
     
  update: Prisma.XOR<Prisma.VacinaUpdateInput, Prisma.VacinaUncheckedUpdateInput>
}

   
                
   
export type VacinaDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
     
                                   
     
  where: Prisma.VacinaWhereUniqueInput
}

   
                    
   
export type VacinaDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                   
     
  where?: Prisma.VacinaWhereInput
     
                                      
     
  limit?: number
}

   
                 
   
export type Vacina$animaisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                          
     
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

   
                        
   
export type VacinaDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
  select?: Prisma.VacinaSelect<ExtArgs> | null
     
                                         
     
  omit?: Prisma.VacinaOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.VacinaInclude<ExtArgs> | null
}
