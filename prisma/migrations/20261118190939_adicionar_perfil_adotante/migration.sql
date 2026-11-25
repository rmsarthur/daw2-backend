  
           

                                                                                                                
                                                                                                                                                          

  
            
ALTER TYPE "TipoUsuario" ADD VALUE 'ADOTANTE';

                 
ALTER TABLE "usuario" DROP CONSTRAINT "usuario_id_instituicao_fkey";

             
ALTER TABLE "adotante" ADD COLUMN     "id_usuario" INTEGER;

            
DROP TABLE "usuario";

              
CREATE TABLE "Usuario" (
    "id_usuario" SERIAL NOT NULL,
    "nome" VARCHAR(200) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "senha" VARCHAR(255) NOT NULL,
    "tipo" "TipoUsuario" NOT NULL DEFAULT 'INSTITUICAO',
    "id_instituicao" INTEGER,

    CONSTRAINT "Usuario_pkey" PRIMARY KEY ("id_usuario")
);

              
CREATE UNIQUE INDEX "Usuario_email_key" ON "Usuario"("email");

              
CREATE UNIQUE INDEX "adotante_id_usuario_key" ON "adotante"("id_usuario");

                
ALTER TABLE "adotante" ADD CONSTRAINT "adotante_id_usuario_fkey" FOREIGN KEY ("id_usuario") REFERENCES "Usuario"("id_usuario") ON DELETE SET NULL ON UPDATE CASCADE;

                
ALTER TABLE "Usuario" ADD CONSTRAINT "Usuario_id_instituicao_fkey" FOREIGN KEY ("id_instituicao") REFERENCES "instituicao"("id_instituicao") ON DELETE SET NULL ON UPDATE CASCADE;
