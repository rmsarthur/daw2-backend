
                                                                     
                    
                                        
               
  
                                                                   
  
                                       
   
import type * as runtime from "@prisma/client/runtime/client"
import type * as $Enums from "../enums.js"
import type * as Prisma from "../internal/prismaNamespace.js"

   
                    
   
   
export type InstituicaoModel = runtime.Types.Result.DefaultSelection<Prisma.$InstituicaoPayload>

export type AggregateInstituicao = {
  _count: InstituicaoCountAggregateOutputType | null
  _avg: InstituicaoAvgAggregateOutputType | null
  _sum: InstituicaoSumAggregateOutputType | null
  _min: InstituicaoMinAggregateOutputType | null
  _max: InstituicaoMaxAggregateOutputType | null
}

export type InstituicaoAvgAggregateOutputType = {
  id_instituicao: number | null
}

export type InstituicaoSumAggregateOutputType = {
  id_instituicao: number | null
}

export type InstituicaoMinAggregateOutputType = {
  id_instituicao: number | null
  cnpj: string | null
  razao_social: string | null
  endereco: string | null
  foto: string | null
}

export type InstituicaoMaxAggregateOutputType = {
  id_instituicao: number | null
  cnpj: string | null
  razao_social: string | null
  endereco: string | null
  foto: string | null
}

export type InstituicaoCountAggregateOutputType = {
  id_instituicao: number
  cnpj: number
  razao_social: number
  endereco: number
  foto: number
  _all: number
}


export type InstituicaoAvgAggregateInputType = {
  id_instituicao?: true
}

export type InstituicaoSumAggregateInputType = {
  id_instituicao?: true
}

export type InstituicaoMinAggregateInputType = {
  id_instituicao?: true
  cnpj?: true
  razao_social?: true
  endereco?: true
  foto?: true
}

export type InstituicaoMaxAggregateInputType = {
  id_instituicao?: true
  cnpj?: true
  razao_social?: true
  endereco?: true
  foto?: true
}

export type InstituicaoCountAggregateInputType = {
  id_instituicao?: true
  cnpj?: true
  razao_social?: true
  endereco?: true
  foto?: true
  _all?: true
}

export type InstituicaoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                           
     
  where?: Prisma.InstituicaoWhereInput
     
                                                                                              
     
                                                  
     
  orderBy?: Prisma.InstituicaoOrderByWithRelationInput | Prisma.InstituicaoOrderByWithRelationInput[]
     
                                                                                                                        
     
                            
     
  cursor?: Prisma.InstituicaoWhereUniqueInput
     
                                                                                                    
     
                                                            
     
  take?: number
     
                                                                                                    
     
                                     
     
  skip?: number
     
                                                                                                       
     
                                
     
  _count?: true | InstituicaoCountAggregateInputType
     
                                                                                                       
     
                                   
     
  _avg?: InstituicaoAvgAggregateInputType
     
                                                                                                       
     
                               
     
  _sum?: InstituicaoSumAggregateInputType
     
                                                                                                       
     
                                                  
     
  _min?: InstituicaoMinAggregateInputType
     
                                                                                                       
     
                                                  
     
  _max?: InstituicaoMaxAggregateInputType
}

export type GetInstituicaoAggregateType<T extends InstituicaoAggregateArgs> = {
      [P in keyof T & keyof AggregateInstituicao]: P extends '_count' | 'count'
    ? T[P] extends true
      ? number
      : Prisma.GetScalarType<T[P], AggregateInstituicao[P]>
    : Prisma.GetScalarType<T[P], AggregateInstituicao[P]>
}




export type InstituicaoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.InstituicaoWhereInput
  orderBy?: Prisma.InstituicaoOrderByWithAggregationInput | Prisma.InstituicaoOrderByWithAggregationInput[]
  by: Prisma.InstituicaoScalarFieldEnum[] | Prisma.InstituicaoScalarFieldEnum
  having?: Prisma.InstituicaoScalarWhereWithAggregatesInput
  take?: number
  skip?: number
  _count?: InstituicaoCountAggregateInputType | true
  _avg?: InstituicaoAvgAggregateInputType
  _sum?: InstituicaoSumAggregateInputType
  _min?: InstituicaoMinAggregateInputType
  _max?: InstituicaoMaxAggregateInputType
}

export type InstituicaoGroupByOutputType = {
  id_instituicao: number
  cnpj: string
  razao_social: string
  endereco: string
  foto: string | null
  _count: InstituicaoCountAggregateOutputType | null
  _avg: InstituicaoAvgAggregateOutputType | null
  _sum: InstituicaoSumAggregateOutputType | null
  _min: InstituicaoMinAggregateOutputType | null
  _max: InstituicaoMaxAggregateOutputType | null
}

export type GetInstituicaoGroupByPayload<T extends InstituicaoGroupByArgs> = Prisma.PrismaPromise<
  Array<
    Prisma.PickEnumerable<InstituicaoGroupByOutputType, T['by']> &
      {
        [P in ((keyof T) & (keyof InstituicaoGroupByOutputType))]: P extends '_count'
          ? T[P] extends boolean
            ? number
            : Prisma.GetScalarType<T[P], InstituicaoGroupByOutputType[P]>
          : Prisma.GetScalarType<T[P], InstituicaoGroupByOutputType[P]>
      }
    >
  >



export type InstituicaoWhereInput = {
  AND?: Prisma.InstituicaoWhereInput | Prisma.InstituicaoWhereInput[]
  OR?: Prisma.InstituicaoWhereInput[]
  NOT?: Prisma.InstituicaoWhereInput | Prisma.InstituicaoWhereInput[]
  id_instituicao?: Prisma.IntFilter<"Instituicao"> | number
  cnpj?: Prisma.StringFilter<"Instituicao"> | string
  razao_social?: Prisma.StringFilter<"Instituicao"> | string
  endereco?: Prisma.StringFilter<"Instituicao"> | string
  foto?: Prisma.StringNullableFilter<"Instituicao"> | string | null
  animais?: Prisma.AnimalListRelationFilter
  usuarios?: Prisma.UsuarioListRelationFilter
}

export type InstituicaoOrderByWithRelationInput = {
  id_instituicao?: Prisma.SortOrder
  cnpj?: Prisma.SortOrder
  razao_social?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  foto?: Prisma.SortOrderInput | Prisma.SortOrder
  animais?: Prisma.AnimalOrderByRelationAggregateInput
  usuarios?: Prisma.UsuarioOrderByRelationAggregateInput
}

export type InstituicaoWhereUniqueInput = Prisma.AtLeast<{
  id_instituicao?: number
  cnpj?: string
  AND?: Prisma.InstituicaoWhereInput | Prisma.InstituicaoWhereInput[]
  OR?: Prisma.InstituicaoWhereInput[]
  NOT?: Prisma.InstituicaoWhereInput | Prisma.InstituicaoWhereInput[]
  razao_social?: Prisma.StringFilter<"Instituicao"> | string
  endereco?: Prisma.StringFilter<"Instituicao"> | string
  foto?: Prisma.StringNullableFilter<"Instituicao"> | string | null
  animais?: Prisma.AnimalListRelationFilter
  usuarios?: Prisma.UsuarioListRelationFilter
}, "id_instituicao" | "cnpj">

export type InstituicaoOrderByWithAggregationInput = {
  id_instituicao?: Prisma.SortOrder
  cnpj?: Prisma.SortOrder
  razao_social?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  foto?: Prisma.SortOrderInput | Prisma.SortOrder
  _count?: Prisma.InstituicaoCountOrderByAggregateInput
  _avg?: Prisma.InstituicaoAvgOrderByAggregateInput
  _max?: Prisma.InstituicaoMaxOrderByAggregateInput
  _min?: Prisma.InstituicaoMinOrderByAggregateInput
  _sum?: Prisma.InstituicaoSumOrderByAggregateInput
}

export type InstituicaoScalarWhereWithAggregatesInput = {
  AND?: Prisma.InstituicaoScalarWhereWithAggregatesInput | Prisma.InstituicaoScalarWhereWithAggregatesInput[]
  OR?: Prisma.InstituicaoScalarWhereWithAggregatesInput[]
  NOT?: Prisma.InstituicaoScalarWhereWithAggregatesInput | Prisma.InstituicaoScalarWhereWithAggregatesInput[]
  id_instituicao?: Prisma.IntWithAggregatesFilter<"Instituicao"> | number
  cnpj?: Prisma.StringWithAggregatesFilter<"Instituicao"> | string
  razao_social?: Prisma.StringWithAggregatesFilter<"Instituicao"> | string
  endereco?: Prisma.StringWithAggregatesFilter<"Instituicao"> | string
  foto?: Prisma.StringNullableWithAggregatesFilter<"Instituicao"> | string | null
}

export type InstituicaoCreateInput = {
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  animais?: Prisma.AnimalCreateNestedManyWithoutInstituicaoInput
  usuarios?: Prisma.UsuarioCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoUncheckedCreateInput = {
  id_instituicao?: number
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  animais?: Prisma.AnimalUncheckedCreateNestedManyWithoutInstituicaoInput
  usuarios?: Prisma.UsuarioUncheckedCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoUpdateInput = {
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  animais?: Prisma.AnimalUpdateManyWithoutInstituicaoNestedInput
  usuarios?: Prisma.UsuarioUpdateManyWithoutInstituicaoNestedInput
}

export type InstituicaoUncheckedUpdateInput = {
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  animais?: Prisma.AnimalUncheckedUpdateManyWithoutInstituicaoNestedInput
  usuarios?: Prisma.UsuarioUncheckedUpdateManyWithoutInstituicaoNestedInput
}

export type InstituicaoCreateManyInput = {
  id_instituicao?: number
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
}

export type InstituicaoUpdateManyMutationInput = {
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}

export type InstituicaoUncheckedUpdateManyInput = {
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
}

export type InstituicaoCountOrderByAggregateInput = {
  id_instituicao?: Prisma.SortOrder
  cnpj?: Prisma.SortOrder
  razao_social?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  foto?: Prisma.SortOrder
}

export type InstituicaoAvgOrderByAggregateInput = {
  id_instituicao?: Prisma.SortOrder
}

export type InstituicaoMaxOrderByAggregateInput = {
  id_instituicao?: Prisma.SortOrder
  cnpj?: Prisma.SortOrder
  razao_social?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  foto?: Prisma.SortOrder
}

export type InstituicaoMinOrderByAggregateInput = {
  id_instituicao?: Prisma.SortOrder
  cnpj?: Prisma.SortOrder
  razao_social?: Prisma.SortOrder
  endereco?: Prisma.SortOrder
  foto?: Prisma.SortOrder
}

export type InstituicaoSumOrderByAggregateInput = {
  id_instituicao?: Prisma.SortOrder
}

export type InstituicaoScalarRelationFilter = {
  is?: Prisma.InstituicaoWhereInput
  isNot?: Prisma.InstituicaoWhereInput
}

export type InstituicaoNullableScalarRelationFilter = {
  is?: Prisma.InstituicaoWhereInput | null
  isNot?: Prisma.InstituicaoWhereInput | null
}

export type StringFieldUpdateOperationsInput = {
  set?: string
}

export type NullableStringFieldUpdateOperationsInput = {
  set?: string | null
}

export type IntFieldUpdateOperationsInput = {
  set?: number
  increment?: number
  decrement?: number
  multiply?: number
  divide?: number
}

export type InstituicaoCreateNestedOneWithoutAnimaisInput = {
  create?: Prisma.XOR<Prisma.InstituicaoCreateWithoutAnimaisInput, Prisma.InstituicaoUncheckedCreateWithoutAnimaisInput>
  connectOrCreate?: Prisma.InstituicaoCreateOrConnectWithoutAnimaisInput
  connect?: Prisma.InstituicaoWhereUniqueInput
}

export type InstituicaoUpdateOneRequiredWithoutAnimaisNestedInput = {
  create?: Prisma.XOR<Prisma.InstituicaoCreateWithoutAnimaisInput, Prisma.InstituicaoUncheckedCreateWithoutAnimaisInput>
  connectOrCreate?: Prisma.InstituicaoCreateOrConnectWithoutAnimaisInput
  upsert?: Prisma.InstituicaoUpsertWithoutAnimaisInput
  connect?: Prisma.InstituicaoWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.InstituicaoUpdateToOneWithWhereWithoutAnimaisInput, Prisma.InstituicaoUpdateWithoutAnimaisInput>, Prisma.InstituicaoUncheckedUpdateWithoutAnimaisInput>
}

export type InstituicaoCreateNestedOneWithoutUsuariosInput = {
  create?: Prisma.XOR<Prisma.InstituicaoCreateWithoutUsuariosInput, Prisma.InstituicaoUncheckedCreateWithoutUsuariosInput>
  connectOrCreate?: Prisma.InstituicaoCreateOrConnectWithoutUsuariosInput
  connect?: Prisma.InstituicaoWhereUniqueInput
}

export type InstituicaoUpdateOneWithoutUsuariosNestedInput = {
  create?: Prisma.XOR<Prisma.InstituicaoCreateWithoutUsuariosInput, Prisma.InstituicaoUncheckedCreateWithoutUsuariosInput>
  connectOrCreate?: Prisma.InstituicaoCreateOrConnectWithoutUsuariosInput
  upsert?: Prisma.InstituicaoUpsertWithoutUsuariosInput
  disconnect?: Prisma.InstituicaoWhereInput | boolean
  delete?: Prisma.InstituicaoWhereInput | boolean
  connect?: Prisma.InstituicaoWhereUniqueInput
  update?: Prisma.XOR<Prisma.XOR<Prisma.InstituicaoUpdateToOneWithWhereWithoutUsuariosInput, Prisma.InstituicaoUpdateWithoutUsuariosInput>, Prisma.InstituicaoUncheckedUpdateWithoutUsuariosInput>
}

export type InstituicaoCreateWithoutAnimaisInput = {
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  usuarios?: Prisma.UsuarioCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoUncheckedCreateWithoutAnimaisInput = {
  id_instituicao?: number
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  usuarios?: Prisma.UsuarioUncheckedCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoCreateOrConnectWithoutAnimaisInput = {
  where: Prisma.InstituicaoWhereUniqueInput
  create: Prisma.XOR<Prisma.InstituicaoCreateWithoutAnimaisInput, Prisma.InstituicaoUncheckedCreateWithoutAnimaisInput>
}

export type InstituicaoUpsertWithoutAnimaisInput = {
  update: Prisma.XOR<Prisma.InstituicaoUpdateWithoutAnimaisInput, Prisma.InstituicaoUncheckedUpdateWithoutAnimaisInput>
  create: Prisma.XOR<Prisma.InstituicaoCreateWithoutAnimaisInput, Prisma.InstituicaoUncheckedCreateWithoutAnimaisInput>
  where?: Prisma.InstituicaoWhereInput
}

export type InstituicaoUpdateToOneWithWhereWithoutAnimaisInput = {
  where?: Prisma.InstituicaoWhereInput
  data: Prisma.XOR<Prisma.InstituicaoUpdateWithoutAnimaisInput, Prisma.InstituicaoUncheckedUpdateWithoutAnimaisInput>
}

export type InstituicaoUpdateWithoutAnimaisInput = {
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  usuarios?: Prisma.UsuarioUpdateManyWithoutInstituicaoNestedInput
}

export type InstituicaoUncheckedUpdateWithoutAnimaisInput = {
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  usuarios?: Prisma.UsuarioUncheckedUpdateManyWithoutInstituicaoNestedInput
}

export type InstituicaoCreateWithoutUsuariosInput = {
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  animais?: Prisma.AnimalCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoUncheckedCreateWithoutUsuariosInput = {
  id_instituicao?: number
  cnpj: string
  razao_social: string
  endereco: string
  foto?: string | null
  animais?: Prisma.AnimalUncheckedCreateNestedManyWithoutInstituicaoInput
}

export type InstituicaoCreateOrConnectWithoutUsuariosInput = {
  where: Prisma.InstituicaoWhereUniqueInput
  create: Prisma.XOR<Prisma.InstituicaoCreateWithoutUsuariosInput, Prisma.InstituicaoUncheckedCreateWithoutUsuariosInput>
}

export type InstituicaoUpsertWithoutUsuariosInput = {
  update: Prisma.XOR<Prisma.InstituicaoUpdateWithoutUsuariosInput, Prisma.InstituicaoUncheckedUpdateWithoutUsuariosInput>
  create: Prisma.XOR<Prisma.InstituicaoCreateWithoutUsuariosInput, Prisma.InstituicaoUncheckedCreateWithoutUsuariosInput>
  where?: Prisma.InstituicaoWhereInput
}

export type InstituicaoUpdateToOneWithWhereWithoutUsuariosInput = {
  where?: Prisma.InstituicaoWhereInput
  data: Prisma.XOR<Prisma.InstituicaoUpdateWithoutUsuariosInput, Prisma.InstituicaoUncheckedUpdateWithoutUsuariosInput>
}

export type InstituicaoUpdateWithoutUsuariosInput = {
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  animais?: Prisma.AnimalUpdateManyWithoutInstituicaoNestedInput
}

export type InstituicaoUncheckedUpdateWithoutUsuariosInput = {
  id_instituicao?: Prisma.IntFieldUpdateOperationsInput | number
  cnpj?: Prisma.StringFieldUpdateOperationsInput | string
  razao_social?: Prisma.StringFieldUpdateOperationsInput | string
  endereco?: Prisma.StringFieldUpdateOperationsInput | string
  foto?: Prisma.NullableStringFieldUpdateOperationsInput | string | null
  animais?: Prisma.AnimalUncheckedUpdateManyWithoutInstituicaoNestedInput
}


   
                                        
   

export type InstituicaoCountOutputType = {
  animais: number
  usuarios: number
}

export type InstituicaoCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animais?: boolean | InstituicaoCountOutputTypeCountAnimaisArgs
  usuarios?: boolean | InstituicaoCountOutputTypeCountUsuariosArgs
}

   
                                            
   
export type InstituicaoCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                                        
     
  select?: Prisma.InstituicaoCountOutputTypeSelect<ExtArgs> | null
}

   
                                            
   
export type InstituicaoCountOutputTypeCountAnimaisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.AnimalWhereInput
}

   
                                            
   
export type InstituicaoCountOutputTypeCountUsuariosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  where?: Prisma.UsuarioWhereInput
}


export type InstituicaoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_instituicao?: boolean
  cnpj?: boolean
  razao_social?: boolean
  endereco?: boolean
  foto?: boolean
  animais?: boolean | Prisma.Instituicao$animaisArgs<ExtArgs>
  usuarios?: boolean | Prisma.Instituicao$usuariosArgs<ExtArgs>
  _count?: boolean | Prisma.InstituicaoCountOutputTypeDefaultArgs<ExtArgs>
}, ExtArgs["result"]["instituicao"]>

export type InstituicaoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_instituicao?: boolean
  cnpj?: boolean
  razao_social?: boolean
  endereco?: boolean
  foto?: boolean
}, ExtArgs["result"]["instituicao"]>

export type InstituicaoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
  id_instituicao?: boolean
  cnpj?: boolean
  razao_social?: boolean
  endereco?: boolean
  foto?: boolean
}, ExtArgs["result"]["instituicao"]>

export type InstituicaoSelectScalar = {
  id_instituicao?: boolean
  cnpj?: boolean
  razao_social?: boolean
  endereco?: boolean
  foto?: boolean
}

export type InstituicaoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id_instituicao" | "cnpj" | "razao_social" | "endereco" | "foto", ExtArgs["result"]["instituicao"]>
export type InstituicaoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  animais?: boolean | Prisma.Instituicao$animaisArgs<ExtArgs>
  usuarios?: boolean | Prisma.Instituicao$usuariosArgs<ExtArgs>
  _count?: boolean | Prisma.InstituicaoCountOutputTypeDefaultArgs<ExtArgs>
}
export type InstituicaoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {}
export type InstituicaoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {}

export type $InstituicaoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
  name: "Instituicao"
  objects: {
    animais: Prisma.$AnimalPayload<ExtArgs>[]
    usuarios: Prisma.$UsuarioPayload<ExtArgs>[]
  }
  scalars: runtime.Types.Extensions.GetPayloadResult<{
    id_instituicao: number
    cnpj: string
    razao_social: string
    endereco: string
    foto: string | null
  }, ExtArgs["result"]["instituicao"]>
  composites: {}
}

export type InstituicaoGetPayload<S extends boolean | null | undefined | InstituicaoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload, S>

export type InstituicaoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> =
  Omit<InstituicaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: InstituicaoCountAggregateInputType | true
  }

export interface InstituicaoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Instituicao'], meta: { name: 'Instituicao' } }
     
                                                          
                                                                              
             
                           
                                                              
               
                                   
        
       
     
  findUnique<T extends InstituicaoFindUniqueArgs>(args: Prisma.SelectSubset<T, InstituicaoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                                                             
                              
                                                                                     
             
                           
                                                                     
               
                                   
        
       
     
  findUniqueOrThrow<T extends InstituicaoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, InstituicaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                        
                                                                              
                                                     
                                                                             
             
                           
                                                             
               
                                   
        
       
     
  findFirst<T extends InstituicaoFindFirstArgs>(args?: Prisma.SelectSubset<T, InstituicaoFindFirstArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>

     
                                                          
                                                                               
                                                                              
                                                     
                                                                                    
             
                           
                                                                    
               
                                   
        
       
     
  findFirstOrThrow<T extends InstituicaoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, InstituicaoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                                            
                                                                              
                                                     
                                                                                                
             
                            
                                                             
     
                                 
                                                                         
     
                                        
                                                                                                                      
     
     
  findMany<T extends InstituicaoFindManyArgs>(args?: Prisma.SelectSubset<T, InstituicaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>

     
                          
                                                                             
             
                              
                                                          
              
                                            
        
       
     
     
  create<T extends InstituicaoCreateArgs>(args: Prisma.SelectSubset<T, InstituicaoCreateArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                              
                                                                                     
             
                                
                                                              
              
                                 
        
       
         
     
  createMany<T extends InstituicaoCreateManyArgs>(args?: Prisma.SelectSubset<T, InstituicaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                         
                                                                                              
             
                                
                                                                       
              
                                 
        
       
     
                                                                     
                                                                                             
                                        
              
                                 
        
       
                                                                              
                                                     
     
     
  createManyAndReturn<T extends InstituicaoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, InstituicaoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>

     
                          
                                                                               
             
                              
                                                          
               
                                                
        
       
     
     
  delete<T extends InstituicaoDeleteArgs>(args: Prisma.SelectSubset<T, InstituicaoDeleteArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                            
                                                                               
             
                              
                                                          
               
                                   
         
              
                                 
        
       
     
     
  update<T extends InstituicaoUpdateArgs>(args: Prisma.SelectSubset<T, InstituicaoUpdateArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>

     
                                      
                                                                                          
             
                                 
                                                            
               
                                   
        
       
     
     
  deleteMany<T extends InstituicaoDeleteManyArgs>(args?: Prisma.SelectSubset<T, InstituicaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                      
                                                                              
                                                     
                                                                                    
             
                                
                                                              
               
                                   
         
              
                                 
        
       
     
     
  updateMany<T extends InstituicaoUpdateManyArgs>(args: Prisma.SelectSubset<T, InstituicaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>

     
                                                                                   
                                                                                              
             
                                
                                                                       
               
                                   
         
              
                                 
        
       
     
                                                                             
                                                                                             
                                        
               
                                   
         
              
                                 
        
       
                                                                              
                                                     
     
     
  updateManyAndReturn<T extends InstituicaoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, InstituicaoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>

     
                                      
                                                                                       
             
                                      
                                                          
                
                                            
         
                
                                                 
         
               
                                                                
        
       
     
  upsert<T extends InstituicaoUpsertArgs>(args: Prisma.SelectSubset<T, InstituicaoUpsertArgs<ExtArgs>>): Prisma.Prisma__InstituicaoClient<runtime.Types.Result.GetResult<Prisma.$InstituicaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>


     
                                      
                                                                              
                                                     
                                                                                    
             
                                        
                                                   
               
                                                                
        
       
     
  count<T extends InstituicaoCountArgs>(
    args?: Prisma.Subset<T, InstituicaoCountArgs>,
  ): Prisma.PrismaPromise<
    T extends runtime.Types.Utils.Record<'select', any>
      ? T['select'] extends true
        ? number
        : Prisma.GetScalarType<T['select'], InstituicaoCountAggregateOutputType>
      : number
  >

     
                                                                    
                                                                              
                                                     
                                                                                                                   
             
                                
                                      
                               
                                                       
              
                   
         
               
                 
                                 
           
         
                 
                    
         
                
       
     
  aggregate<T extends InstituicaoAggregateArgs>(args: Prisma.Subset<T, InstituicaoAggregateArgs>): Prisma.PrismaPromise<GetInstituicaoAggregateType<T>>

     
                          
                                                                              
                                                     
                                                               
             
                                                    
                                               
                                 
                 
                        
         
                
                   
         
       
     
     
  groupBy<
    T extends InstituicaoGroupByArgs,
    HasSelectOrTake extends Prisma.Or<
      Prisma.Extends<'skip', Prisma.Keys<T>>,
      Prisma.Extends<'take', Prisma.Keys<T>>
    >,
    OrderByArg extends Prisma.True extends HasSelectOrTake
      ? { orderBy: InstituicaoGroupByArgs['orderBy'] }
      : { orderBy?: InstituicaoGroupByArgs['orderBy'] },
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
  >(args: Prisma.SubsetIntersection<T, InstituicaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetInstituicaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
   
                                  
   
readonly fields: InstituicaoFieldRefs;
}

   
                                                                    
                                        
                                                              
                                                        
   
export interface Prisma__InstituicaoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
  readonly [Symbol.toStringTag]: "PrismaPromise"
  animais<T extends Prisma.Instituicao$animaisArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Instituicao$animaisArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
  usuarios<T extends Prisma.Instituicao$usuariosArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Instituicao$usuariosArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$UsuarioPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>
     
                                                                           
                                                                             
                                                                            
                                                                              
     
  then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>
     
                                                               
                                                                            
                                                           
     
  catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>
     
                                                                                                 
                                                         
                                                                                                  
                                                           
     
  finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>
}




   
                                  
   
export interface InstituicaoFieldRefs {
  readonly id_instituicao: Prisma.FieldRef<"Instituicao", 'Int'>
  readonly cnpj: Prisma.FieldRef<"Instituicao", 'String'>
  readonly razao_social: Prisma.FieldRef<"Instituicao", 'String'>
  readonly endereco: Prisma.FieldRef<"Instituicao", 'String'>
  readonly foto: Prisma.FieldRef<"Instituicao", 'String'>
}
    

                    
   
                         
   
export type InstituicaoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                        
     
  where: Prisma.InstituicaoWhereUniqueInput
}

   
                                
   
export type InstituicaoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                        
     
  where: Prisma.InstituicaoWhereUniqueInput
}

   
                        
   
export type InstituicaoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                        
     
  where?: Prisma.InstituicaoWhereInput
     
                                                                                              
     
                                                  
     
  orderBy?: Prisma.InstituicaoOrderByWithRelationInput | Prisma.InstituicaoOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                      
     
  cursor?: Prisma.InstituicaoWhereUniqueInput
     
                                                                                                    
     
                                                            
     
  take?: number
     
                                                                                                    
     
                                     
     
  skip?: number
     
                                                                                                
     
                                                   
     
  distinct?: Prisma.InstituicaoScalarFieldEnum | Prisma.InstituicaoScalarFieldEnum[]
}

   
                               
   
export type InstituicaoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                        
     
  where?: Prisma.InstituicaoWhereInput
     
                                                                                              
     
                                                  
     
  orderBy?: Prisma.InstituicaoOrderByWithRelationInput | Prisma.InstituicaoOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                      
     
  cursor?: Prisma.InstituicaoWhereUniqueInput
     
                                                                                                    
     
                                                            
     
  take?: number
     
                                                                                                    
     
                                     
     
  skip?: number
     
                                                                                                
     
                                                   
     
  distinct?: Prisma.InstituicaoScalarFieldEnum | Prisma.InstituicaoScalarFieldEnum[]
}

   
                       
   
export type InstituicaoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                         
     
  where?: Prisma.InstituicaoWhereInput
     
                                                                                              
     
                                                  
     
  orderBy?: Prisma.InstituicaoOrderByWithRelationInput | Prisma.InstituicaoOrderByWithRelationInput[]
     
                                                                                                                        
     
                                                
     
  cursor?: Prisma.InstituicaoWhereUniqueInput
     
                                                                                                    
     
                                                            
     
  take?: number
     
                                                                                                    
     
                                     
     
  skip?: number
     
                                                                                                
     
                                                   
     
  distinct?: Prisma.InstituicaoScalarFieldEnum | Prisma.InstituicaoScalarFieldEnum[]
}

   
                     
   
export type InstituicaoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                             
     
  data: Prisma.XOR<Prisma.InstituicaoCreateInput, Prisma.InstituicaoUncheckedCreateInput>
}

   
                         
   
export type InstituicaoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                               
     
  data: Prisma.InstituicaoCreateManyInput | Prisma.InstituicaoCreateManyInput[]
  skipDuplicates?: boolean
}

   
                                  
   
export type InstituicaoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelectCreateManyAndReturn<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                               
     
  data: Prisma.InstituicaoCreateManyInput | Prisma.InstituicaoCreateManyInput[]
  skipDuplicates?: boolean
}

   
                     
   
export type InstituicaoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                             
     
  data: Prisma.XOR<Prisma.InstituicaoUpdateInput, Prisma.InstituicaoUncheckedUpdateInput>
     
                                         
     
  where: Prisma.InstituicaoWhereUniqueInput
}

   
                         
   
export type InstituicaoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                          
     
  data: Prisma.XOR<Prisma.InstituicaoUpdateManyMutationInput, Prisma.InstituicaoUncheckedUpdateManyInput>
     
                                        
     
  where?: Prisma.InstituicaoWhereInput
     
                                           
     
  limit?: number
}

   
                                  
   
export type InstituicaoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelectUpdateManyAndReturn<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                          
     
  data: Prisma.XOR<Prisma.InstituicaoUpdateManyMutationInput, Prisma.InstituicaoUncheckedUpdateManyInput>
     
                                        
     
  where?: Prisma.InstituicaoWhereInput
     
                                           
     
  limit?: number
}

   
                     
   
export type InstituicaoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                                                          
     
  where: Prisma.InstituicaoWhereUniqueInput
     
                                                                                                                  
     
  create: Prisma.XOR<Prisma.InstituicaoCreateInput, Prisma.InstituicaoUncheckedCreateInput>
     
                                                                                                    
     
  update: Prisma.XOR<Prisma.InstituicaoUpdateInput, Prisma.InstituicaoUncheckedUpdateInput>
}

   
                     
   
export type InstituicaoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
     
                                        
     
  where: Prisma.InstituicaoWhereUniqueInput
}

   
                         
   
export type InstituicaoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                        
     
  where?: Prisma.InstituicaoWhereInput
     
                                           
     
  limit?: number
}

   
                      
   
export type Instituicao$animaisArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                    
     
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

   
                       
   
export type Instituicao$usuariosArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                     
     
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

   
                             
   
export type InstituicaoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
     
                                                         
     
  select?: Prisma.InstituicaoSelect<ExtArgs> | null
     
                                              
     
  omit?: Prisma.InstituicaoOmit<ExtArgs> | null
     
                                                 
     
  include?: Prisma.InstituicaoInclude<ExtArgs> | null
}
