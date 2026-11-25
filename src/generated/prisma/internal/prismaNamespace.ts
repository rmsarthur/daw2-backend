
                                                                     
                    
                                        
               
  
                                                               
  
                                                                   
  
                                                                                                  
                                                                                              
  
                                                                                                     
                                        
   

import * as runtime from "@prisma/client/runtime/client"
import type * as Prisma from "../models.js"
import { type PrismaClient } from "./class.js"

export type * from '../models.js'

export type DMMF = typeof runtime.DMMF

export type PrismaPromise<T> = runtime.Types.Public.PrismaPromise<T>

   
                
   

export const PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
export type PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError

export const PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
export type PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError

export const PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
export type PrismaClientRustPanicError = runtime.PrismaClientRustPanicError

export const PrismaClientInitializationError = runtime.PrismaClientInitializationError
export type PrismaClientInitializationError = runtime.PrismaClientInitializationError

export const PrismaClientValidationError = runtime.PrismaClientValidationError
export type PrismaClientValidationError = runtime.PrismaClientValidationError

   
                                
   
export const sql = runtime.sqltag
export const empty = runtime.empty
export const join = runtime.join
export const raw = runtime.raw
export const Sql = runtime.Sql
export type Sql = runtime.Sql



   
             
   
export const Decimal = runtime.Decimal
export type Decimal = runtime.Decimal

export type DecimalJsLike = runtime.DecimalJsLike

   
            
  
export type Extension = runtime.Types.Extensions.UserArgs
export const getExtensionContext = runtime.Extensions.getExtensionContext
export type Args<T, F extends runtime.Operation> = runtime.Types.Public.Args<T, F>
export type Payload<T, F extends runtime.Operation = never> = runtime.Types.Public.Payload<T, F>
export type Result<T, A, F extends runtime.Operation> = runtime.Types.Public.Result<T, A, F>
export type Exact<A, W> = runtime.Types.Public.Exact<A, W>

export type PrismaVersion = {
  client: string
  engine: string
}

   
                                   
                                                                 
   
export const prismaVersion: PrismaVersion = {
  client: "7.10.1",
  engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
}

   
                
   

export type Bytes = runtime.Bytes
export type JsonObject = runtime.JsonObject
export type JsonArray = runtime.JsonArray
export type JsonValue = runtime.JsonValue
export type InputJsonObject = runtime.InputJsonObject
export type InputJsonArray = runtime.InputJsonArray
export type InputJsonValue = runtime.InputJsonValue


export const NullTypes = {
  DbNull: runtime.NullTypes.DbNull as (new (secret: never) => typeof runtime.DbNull),
  JsonNull: runtime.NullTypes.JsonNull as (new (secret: never) => typeof runtime.JsonNull),
  AnyNull: runtime.NullTypes.AnyNull as (new (secret: never) => typeof runtime.AnyNull),
}
   
                                                                                       
  
                                                                                                                                           
   
export const DbNull = runtime.DbNull

   
                                                                                       
  
                                                                                                                                           
   
export const JsonNull = runtime.JsonNull

   
                                                                                  
  
                                                                                                                                           
   
export const AnyNull = runtime.AnyNull


type SelectAndInclude = {
  select: any
  include: any
}

type SelectAndOmit = {
  select: any
  omit: any
}

   
                                                                 
   
type Prisma__Pick<T, K extends keyof T> = {
    [P in K]: T[P];
};

export type Enumerable<T> = T | Array<T>;

   
         
                                                                                   
   
export type Subset<T, U> = {
  [key in keyof T]: key extends keyof U ? T[key] : never;
};

   
                                                                          
  
                                                                               
                                                                             
                                                                             
                                                                           
                                                                       
                                    
   
export type PrismaClientConstructorArgs<Options extends PrismaClientOptions> =
  [PrismaClientOptions] extends [Options] ? PrismaClientOptions : Subset<Options, PrismaClientOptions>;

   
               
                                                                                    
                                                                                              
   
export type SelectSubset<T, U> = {
  [key in keyof T]: key extends keyof U ? T[key] : never
} &
  (T extends SelectAndInclude
    ? 'Please either choose `select` or `include`.'
    : T extends SelectAndOmit
      ? 'Please either choose `select` or `omit`.'
      : {})

   
                        
                                                                     
   
export type SubsetIntersection<T, U, K> = {
  [key in keyof T]: key extends keyof U ? T[key] : never
} &
  K

type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

   
                                                             
                                                                                                
   
export type XOR<T, U> =
  T extends object ?
  U extends object ?
    ((Without<T, U> & U) | (Without<U, T> & T)) & object
  : U : T


   
                 
   
type IsObject<T extends any> = T extends Array<any>
? False
: T extends Date
? False
: T extends Uint8Array
? False
: T extends BigInt
? False
: T extends object
? True
: False


   
                        
   
export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

   
                   
   

type __Either<O extends object, K extends Key> = Omit<O, K> &
  {
                      
    [P in K]: Prisma__Pick<O, P & keyof O>                        
  }[K]

type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

type _Either<
  O extends object,
  K extends Key,
  strict extends Boolean
> = {
  1: EitherStrict<O, K>
  0: EitherLoose<O, K>
}[strict]

export type Either<
  O extends object,
  K extends Key,
  strict extends Boolean = 1
> = O extends unknown ? _Either<O, K, strict> : never

export type Union = any

export type PatchUndefined<O extends object, O1 extends object> = {
  [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
} & {}

                                
export type IntersectOf<U extends Union> = (
  U extends unknown ? (k: U) => void : never
) extends (k: infer I) => void
  ? I
  : never

export type Overwrite<O extends object, O1 extends object> = {
    [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
} & {};

type _Merge<U extends object> = IntersectOf<Overwrite<U, {
    [K in keyof U]-?: At<U, K>;
}>>;

type Key = string | number | symbol;
type AtStrict<O extends object, K extends Key> = O[K & keyof O];
type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
    1: AtStrict<O, K>;
    0: AtLoose<O, K>;
}[strict];

export type ComputeRaw<A extends any> = A extends Function ? A : {
  [K in keyof A]: A[K];
} & {};

export type OptionalFlat<O> = {
  [K in keyof O]?: O[K];
} & {};

type _Record<K extends keyof any, T> = {
  [P in K]: T;
};

                                                          
type NoExpand<T> = T extends unknown ? T : never;

                                                           
export type AtLeast<O extends object, K extends string> = NoExpand<
  O extends unknown
  ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
    | {[P in keyof O as P extends K ? P : never]-?: O[P]} & O
  : never>;

type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
                                    

export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

export type Boolean = True | False

export type True = 1

export type False = 0

export type Not<B extends Boolean> = {
  0: 1
  1: 0
}[B]

export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
  ? 0                             
  : A1 extends A2
  ? 1
  : 0

export type Has<U extends Union, U1 extends Union> = Not<
  Extends<Exclude<U1, U>, U1>
>

export type Or<B1 extends Boolean, B2 extends Boolean> = {
  0: {
    0: 0
    1: 1
  }
  1: {
    0: 1
    1: 1
  }
}[B1][B2]

export type Keys<U extends Union> = U extends unknown ? keyof U : never

export type GetScalarType<T, O> = O extends object ? {
  [P in keyof T]: P extends keyof O
    ? O[P]
    : never
} : never

type FieldPaths<
  T,
  U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
> = IsObject<T> extends True ? U : T

export type GetHavingFields<T> = {
  [K in keyof T]: Or<
    Or<Extends<'OR', K>, Extends<'AND', K>>,
    Extends<'NOT', K>
  > extends True
    ?                                            
                                                            
                                                                                    
      T[K] extends infer TK
      ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
      : never
    : {} extends FieldPaths<T[K]>
    ? never
    : K
}[keyof T]

   
                         
   
type _TupleToUnion<T> = T extends (infer E)[] ? E : never
type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
export type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

   
                                                                 
   
export type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

   
                                    
   
export type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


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



export interface TypeMapCb<GlobalOmitOptions = {}> extends runtime.Types.Utils.Fn<{extArgs: runtime.Types.Extensions.InternalArgs }, runtime.Types.Utils.Record<string, any>> {
  returns: TypeMap<this['params']['extArgs'], GlobalOmitOptions>
}

export type TypeMap<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> = {
  globalOmitOptions: {
    omit: GlobalOmitOptions
  }
  meta: {
    modelProps: "instituicao" | "animal" | "vacina" | "animalVacina" | "adotante" | "match" | "usuario"
    txIsolationLevel: TransactionIsolationLevel
  }
  model: {
    Instituicao: {
      payload: Prisma.$InstituicaoPayload<ExtArgs>
      fields: Prisma.InstituicaoFieldRefs
      operations: {
        findUnique: {
          args: Prisma.InstituicaoFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.InstituicaoFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        findFirst: {
          args: Prisma.InstituicaoFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.InstituicaoFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        findMany: {
          args: Prisma.InstituicaoFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>[]
        }
        create: {
          args: Prisma.InstituicaoCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        createMany: {
          args: Prisma.InstituicaoCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.InstituicaoCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>[]
        }
        delete: {
          args: Prisma.InstituicaoDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        update: {
          args: Prisma.InstituicaoUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        deleteMany: {
          args: Prisma.InstituicaoDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.InstituicaoUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.InstituicaoUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>[]
        }
        upsert: {
          args: Prisma.InstituicaoUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$InstituicaoPayload>
        }
        aggregate: {
          args: Prisma.InstituicaoAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateInstituicao>
        }
        groupBy: {
          args: Prisma.InstituicaoGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.InstituicaoGroupByOutputType>[]
        }
        count: {
          args: Prisma.InstituicaoCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.InstituicaoCountAggregateOutputType> | number
        }
      }
    }
    Animal: {
      payload: Prisma.$AnimalPayload<ExtArgs>
      fields: Prisma.AnimalFieldRefs
      operations: {
        findUnique: {
          args: Prisma.AnimalFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.AnimalFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        findFirst: {
          args: Prisma.AnimalFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.AnimalFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        findMany: {
          args: Prisma.AnimalFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>[]
        }
        create: {
          args: Prisma.AnimalCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        createMany: {
          args: Prisma.AnimalCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.AnimalCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>[]
        }
        delete: {
          args: Prisma.AnimalDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        update: {
          args: Prisma.AnimalUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        deleteMany: {
          args: Prisma.AnimalDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.AnimalUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.AnimalUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>[]
        }
        upsert: {
          args: Prisma.AnimalUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalPayload>
        }
        aggregate: {
          args: Prisma.AnimalAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateAnimal>
        }
        groupBy: {
          args: Prisma.AnimalGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AnimalGroupByOutputType>[]
        }
        count: {
          args: Prisma.AnimalCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AnimalCountAggregateOutputType> | number
        }
      }
    }
    Vacina: {
      payload: Prisma.$VacinaPayload<ExtArgs>
      fields: Prisma.VacinaFieldRefs
      operations: {
        findUnique: {
          args: Prisma.VacinaFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.VacinaFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        findFirst: {
          args: Prisma.VacinaFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.VacinaFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        findMany: {
          args: Prisma.VacinaFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>[]
        }
        create: {
          args: Prisma.VacinaCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        createMany: {
          args: Prisma.VacinaCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.VacinaCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>[]
        }
        delete: {
          args: Prisma.VacinaDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        update: {
          args: Prisma.VacinaUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        deleteMany: {
          args: Prisma.VacinaDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.VacinaUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.VacinaUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>[]
        }
        upsert: {
          args: Prisma.VacinaUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$VacinaPayload>
        }
        aggregate: {
          args: Prisma.VacinaAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateVacina>
        }
        groupBy: {
          args: Prisma.VacinaGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.VacinaGroupByOutputType>[]
        }
        count: {
          args: Prisma.VacinaCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.VacinaCountAggregateOutputType> | number
        }
      }
    }
    AnimalVacina: {
      payload: Prisma.$AnimalVacinaPayload<ExtArgs>
      fields: Prisma.AnimalVacinaFieldRefs
      operations: {
        findUnique: {
          args: Prisma.AnimalVacinaFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.AnimalVacinaFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        findFirst: {
          args: Prisma.AnimalVacinaFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.AnimalVacinaFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        findMany: {
          args: Prisma.AnimalVacinaFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>[]
        }
        create: {
          args: Prisma.AnimalVacinaCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        createMany: {
          args: Prisma.AnimalVacinaCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.AnimalVacinaCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>[]
        }
        delete: {
          args: Prisma.AnimalVacinaDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        update: {
          args: Prisma.AnimalVacinaUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        deleteMany: {
          args: Prisma.AnimalVacinaDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.AnimalVacinaUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.AnimalVacinaUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>[]
        }
        upsert: {
          args: Prisma.AnimalVacinaUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AnimalVacinaPayload>
        }
        aggregate: {
          args: Prisma.AnimalVacinaAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateAnimalVacina>
        }
        groupBy: {
          args: Prisma.AnimalVacinaGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AnimalVacinaGroupByOutputType>[]
        }
        count: {
          args: Prisma.AnimalVacinaCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AnimalVacinaCountAggregateOutputType> | number
        }
      }
    }
    Adotante: {
      payload: Prisma.$AdotantePayload<ExtArgs>
      fields: Prisma.AdotanteFieldRefs
      operations: {
        findUnique: {
          args: Prisma.AdotanteFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.AdotanteFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        findFirst: {
          args: Prisma.AdotanteFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.AdotanteFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        findMany: {
          args: Prisma.AdotanteFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[]
        }
        create: {
          args: Prisma.AdotanteCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        createMany: {
          args: Prisma.AdotanteCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.AdotanteCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[]
        }
        delete: {
          args: Prisma.AdotanteDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        update: {
          args: Prisma.AdotanteUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        deleteMany: {
          args: Prisma.AdotanteDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.AdotanteUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.AdotanteUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>[]
        }
        upsert: {
          args: Prisma.AdotanteUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$AdotantePayload>
        }
        aggregate: {
          args: Prisma.AdotanteAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateAdotante>
        }
        groupBy: {
          args: Prisma.AdotanteGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AdotanteGroupByOutputType>[]
        }
        count: {
          args: Prisma.AdotanteCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AdotanteCountAggregateOutputType> | number
        }
      }
    }
    Match: {
      payload: Prisma.$MatchPayload<ExtArgs>
      fields: Prisma.MatchFieldRefs
      operations: {
        findUnique: {
          args: Prisma.MatchFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.MatchFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        findFirst: {
          args: Prisma.MatchFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.MatchFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        findMany: {
          args: Prisma.MatchFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>[]
        }
        create: {
          args: Prisma.MatchCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        createMany: {
          args: Prisma.MatchCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.MatchCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>[]
        }
        delete: {
          args: Prisma.MatchDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        update: {
          args: Prisma.MatchUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        deleteMany: {
          args: Prisma.MatchDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.MatchUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.MatchUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>[]
        }
        upsert: {
          args: Prisma.MatchUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$MatchPayload>
        }
        aggregate: {
          args: Prisma.MatchAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateMatch>
        }
        groupBy: {
          args: Prisma.MatchGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.MatchGroupByOutputType>[]
        }
        count: {
          args: Prisma.MatchCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.MatchCountAggregateOutputType> | number
        }
      }
    }
    Usuario: {
      payload: Prisma.$UsuarioPayload<ExtArgs>
      fields: Prisma.UsuarioFieldRefs
      operations: {
        findUnique: {
          args: Prisma.UsuarioFindUniqueArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
        }
        findUniqueOrThrow: {
          args: Prisma.UsuarioFindUniqueOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        findFirst: {
          args: Prisma.UsuarioFindFirstArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload> | null
        }
        findFirstOrThrow: {
          args: Prisma.UsuarioFindFirstOrThrowArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        findMany: {
          args: Prisma.UsuarioFindManyArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
        }
        create: {
          args: Prisma.UsuarioCreateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        createMany: {
          args: Prisma.UsuarioCreateManyArgs<ExtArgs>
          result: BatchPayload
        }
        createManyAndReturn: {
          args: Prisma.UsuarioCreateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
        }
        delete: {
          args: Prisma.UsuarioDeleteArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        update: {
          args: Prisma.UsuarioUpdateArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        deleteMany: {
          args: Prisma.UsuarioDeleteManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateMany: {
          args: Prisma.UsuarioUpdateManyArgs<ExtArgs>
          result: BatchPayload
        }
        updateManyAndReturn: {
          args: Prisma.UsuarioUpdateManyAndReturnArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>[]
        }
        upsert: {
          args: Prisma.UsuarioUpsertArgs<ExtArgs>
          result: runtime.Types.Utils.PayloadToResult<Prisma.$UsuarioPayload>
        }
        aggregate: {
          args: Prisma.UsuarioAggregateArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.AggregateUsuario>
        }
        groupBy: {
          args: Prisma.UsuarioGroupByArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.UsuarioGroupByOutputType>[]
        }
        count: {
          args: Prisma.UsuarioCountArgs<ExtArgs>
          result: runtime.Types.Utils.Optional<Prisma.UsuarioCountAggregateOutputType> | number
        }
      }
    }
  }
} & {
  other: {
    payload: any
    operations: {
      $executeRaw: {
        args: [query: TemplateStringsArray | Sql, ...values: any[]],
        result: any
      }
      $executeRawUnsafe: {
        args: [query: string, ...values: any[]],
        result: any
      }
      $queryRaw: {
        args: [query: TemplateStringsArray | Sql, ...values: any[]],
        result: any
      }
      $queryRawUnsafe: {
        args: [query: string, ...values: any[]],
        result: any
      }
    }
  }
}

   
        
   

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



   
                   
   


   
                                     
   
export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


   
                                       
   
export type ListIntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int[]'>
    


   
                                        
   
export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


   
                                          
   
export type ListStringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String[]'>
    


   
                                          
   
export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


   
                                            
   
export type ListDateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime[]'>
    


   
                                                
   
export type EnumTipoResidenciaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoResidencia'>
    


   
                                                  
   
export type ListEnumTipoResidenciaFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoResidencia[]'>
    


   
                                         
   
export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


   
                                             
   
export type EnumStatusMatchFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMatch'>
    


   
                                               
   
export type ListEnumStatusMatchFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'StatusMatch[]'>
    


   
                                             
   
export type EnumTipoUsuarioFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoUsuario'>
    


   
                                               
   
export type ListEnumTipoUsuarioFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'TipoUsuario[]'>
    


   
                                       
   
export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    


   
                                         
   
export type ListFloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float[]'>
    

   
                                                         
   
export type BatchPayload = {
  count: number
}

export const defineExtension = runtime.Extensions.defineExtension as unknown as runtime.Types.Extensions.ExtendsHook<"define", TypeMapCb, runtime.Types.Extensions.DefaultArgs>
export type DefaultPrismaClient = PrismaClient
export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
   
                                                                                                                                                                     
   
export interface PrismaClientBaseOptions {
     
                         
     
  errorFormat?: ErrorFormat
     
             
        
                                      
                                            
     
                           
           
                                         
                                        
                                       
                                        
      
     
                                       
          
                                         
                                        
                                       
                                        
     
        
                                                        
     
  log?: (LogLevel | LogDefinition)[]
     
                                              
                    
                    
     
  transactionOptions?: {
    maxWait?: number
    timeout?: number
    isolationLevel?: TransactionIsolationLevel
  }
     
                                                               
     
             
        
                                      
              
                
                         
          
        
       
        
     
  omit?: GlobalOmitConfig
     
                                                                        
                                                                                    
     
             
        
                                      
               
                  
                        
                         
         
       
        
     
  comments?: runtime.SqlCommenterPlugin[]
     
                                                                                                  
                                                                                              
                                                                                                
                                        
     
             
        
                                      
               
                                  
       
        
     
  queryPlanCacheMaxSize?: number
}

   
                                                                                                                
   
                                           
   
export interface PrismaClientOptionsWithAccelerateUrl extends PrismaClientBaseOptions {
     
                                                                                                                                                                       
     
                                             
     
  accelerateUrl: string
  adapter?: never
}

   
                                                                                                                        
   
                                                
   
export interface PrismaClientOptionsWithAdapter extends PrismaClientBaseOptions {
     
                                                                                                                                                                                          
     
                                                                                                                                                
     
                                                  
     
             
          
                                                  
                                                             
     
                                                                                 
                                                 
        
     
  adapter: runtime.SqlDriverAdapterFactory
  accelerateUrl?: never
}

   
                                                    
   
                                                                                                                                                                                                                                                                                  
   
                                                                      
   
export type PrismaClientOptions = PrismaClientOptionsWithAccelerateUrl | PrismaClientOptionsWithAdapter
export type GlobalOmitConfig = {
  instituicao?: Prisma.InstituicaoOmit
  animal?: Prisma.AnimalOmit
  vacina?: Prisma.VacinaOmit
  animalVacina?: Prisma.AnimalVacinaOmit
  adotante?: Prisma.AdotanteOmit
  match?: Prisma.MatchOmit
  usuario?: Prisma.UsuarioOmit
}

                       
export type LogLevel = 'info' | 'query' | 'warn' | 'error'
export type LogDefinition = {
  level: LogLevel
  emit: 'stdout' | 'event'
}

export type CheckIsLogLevel<T> = T extends LogLevel ? T : never;

export type GetLogType<T> = CheckIsLogLevel<
  T extends LogDefinition ? T['level'] : T
>;

export type GetEvents<T extends any[]> = T extends Array<LogLevel | LogDefinition>
  ? GetLogType<T[number]>
  : never;

export type QueryEvent = {
  timestamp: Date
  query: string
  params: string
  duration: number
  target: string
}

export type LogEvent = {
  timestamp: Date
  message: string
  target: string
}
                           


export type PrismaAction =
  | 'findUnique'
  | 'findUniqueOrThrow'
  | 'findMany'
  | 'findFirst'
  | 'findFirstOrThrow'
  | 'create'
  | 'createMany'
  | 'createManyAndReturn'
  | 'update'
  | 'updateMany'
  | 'updateManyAndReturn'
  | 'upsert'
  | 'delete'
  | 'deleteMany'
  | 'executeRaw'
  | 'queryRaw'
  | 'aggregate'
  | 'count'
  | 'runCommandRaw'
  | 'findRaw'
  | 'groupBy'

   
                                                              
   
export type TransactionClient = Omit<DefaultPrismaClient, runtime.ITXClientDenyList>

