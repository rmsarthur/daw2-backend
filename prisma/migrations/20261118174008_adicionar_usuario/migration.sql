             
CREATE TYPE "TipoUsuario" AS ENUM ('ADMIN', 'INSTITUICAO');

             
CREATE TYPE "TipoResidencia" AS ENUM ('CASA', 'APARTAMENTO', 'CHACARA', 'OUTRO');

             
CREATE TYPE "StatusMatch" AS ENUM ('PENDENTE', 'EM_ANDAMENTO', 'APROVADO', 'CANCELADO');

              
CREATE TABLE "instituicao" (
    "id_instituicao" SERIAL NOT NULL,
    "cnpj" VARCHAR(14) NOT NULL,
    "razao_social" VARCHAR(200) NOT NULL,
    "endereco" VARCHAR(255) NOT NULL,
    "foto" VARCHAR(500),

    CONSTRAINT "instituicao_pkey" PRIMARY KEY ("id_instituicao")
);

              
CREATE TABLE "animal" (
    "id_animal" SERIAL NOT NULL,
    "raca" VARCHAR(100),
    "tipo" VARCHAR(50) NOT NULL,
    "data_nascimento" DATE,
    "detalhes" TEXT,
    "foto" VARCHAR(500),
    "id_instituicao" INTEGER NOT NULL,

    CONSTRAINT "animal_pkey" PRIMARY KEY ("id_animal")
);

              
CREATE TABLE "vacina" (
    "id_vacina" SERIAL NOT NULL,
    "nome" VARCHAR(150) NOT NULL,

    CONSTRAINT "vacina_pkey" PRIMARY KEY ("id_vacina")
);

              
CREATE TABLE "animal_vacina" (
    "id_animal_vacina" SERIAL NOT NULL,
    "id_animal" INTEGER NOT NULL,
    "id_vacina" INTEGER NOT NULL,
    "data_aplicacao" DATE NOT NULL,

    CONSTRAINT "animal_vacina_pkey" PRIMARY KEY ("id_animal_vacina")
);

              
CREATE TABLE "adotante" (
    "id_adotante" SERIAL NOT NULL,
    "cpf" VARCHAR(11) NOT NULL,
    "nome" VARCHAR(200) NOT NULL,
    "endereco" VARCHAR(255) NOT NULL,
    "tipo_residencia" "TipoResidencia" NOT NULL,
    "possui_animais" BOOLEAN NOT NULL,
    "quantidade_animais" INTEGER NOT NULL,
    "tipos_animais" TEXT,

    CONSTRAINT "adotante_pkey" PRIMARY KEY ("id_adotante")
);

              
CREATE TABLE "match" (
    "id_match" SERIAL NOT NULL,
    "id_adotante" INTEGER NOT NULL,
    "id_animal" INTEGER NOT NULL,
    "data_pedido" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "status" "StatusMatch" NOT NULL DEFAULT 'PENDENTE',

    CONSTRAINT "match_pkey" PRIMARY KEY ("id_match")
);

              
CREATE TABLE "usuario" (
    "id_usuario" SERIAL NOT NULL,
    "nome" VARCHAR(200) NOT NULL,
    "email" VARCHAR(255) NOT NULL,
    "senha" VARCHAR(255) NOT NULL,
    "tipo" "TipoUsuario" NOT NULL DEFAULT 'ADMIN',

    CONSTRAINT "usuario_pkey" PRIMARY KEY ("id_usuario")
);

              
CREATE UNIQUE INDEX "instituicao_cnpj_key" ON "instituicao"("cnpj");

              
CREATE INDEX "animal_id_instituicao_idx" ON "animal"("id_instituicao");

              
CREATE INDEX "animal_vacina_id_animal_idx" ON "animal_vacina"("id_animal");

              
CREATE INDEX "animal_vacina_id_vacina_idx" ON "animal_vacina"("id_vacina");

              
CREATE UNIQUE INDEX "adotante_cpf_key" ON "adotante"("cpf");

              
CREATE INDEX "match_id_adotante_idx" ON "match"("id_adotante");

              
CREATE INDEX "match_id_animal_idx" ON "match"("id_animal");

              
CREATE UNIQUE INDEX "usuario_email_key" ON "usuario"("email");

                
ALTER TABLE "animal" ADD CONSTRAINT "animal_id_instituicao_fkey" FOREIGN KEY ("id_instituicao") REFERENCES "instituicao"("id_instituicao") ON DELETE RESTRICT ON UPDATE CASCADE;

                
ALTER TABLE "animal_vacina" ADD CONSTRAINT "animal_vacina_id_animal_fkey" FOREIGN KEY ("id_animal") REFERENCES "animal"("id_animal") ON DELETE RESTRICT ON UPDATE CASCADE;

                
ALTER TABLE "animal_vacina" ADD CONSTRAINT "animal_vacina_id_vacina_fkey" FOREIGN KEY ("id_vacina") REFERENCES "vacina"("id_vacina") ON DELETE RESTRICT ON UPDATE CASCADE;

                
ALTER TABLE "match" ADD CONSTRAINT "match_id_adotante_fkey" FOREIGN KEY ("id_adotante") REFERENCES "adotante"("id_adotante") ON DELETE RESTRICT ON UPDATE CASCADE;

                
ALTER TABLE "match" ADD CONSTRAINT "match_id_animal_fkey" FOREIGN KEY ("id_animal") REFERENCES "animal"("id_animal") ON DELETE RESTRICT ON UPDATE CASCADE;
