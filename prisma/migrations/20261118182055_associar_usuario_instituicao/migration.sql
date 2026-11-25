             
ALTER TABLE "usuario" ADD COLUMN     "id_instituicao" INTEGER;

                
ALTER TABLE "usuario" ADD CONSTRAINT "usuario_id_instituicao_fkey" FOREIGN KEY ("id_instituicao") REFERENCES "instituicao"("id_instituicao") ON DELETE SET NULL ON UPDATE CASCADE;
