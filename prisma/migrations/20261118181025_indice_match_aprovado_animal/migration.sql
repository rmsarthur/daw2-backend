CREATE UNIQUE INDEX "unique_match_aprovado_animal"
ON "match" ("id_animal")
WHERE "status" = 'APROVADO';