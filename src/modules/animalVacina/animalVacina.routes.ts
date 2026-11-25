
import { Router } from "express";
import { AnimalVacinaController } from "./animalVacina.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new AnimalVacinaController();

router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Animal-Vacinas
 *     description: Gerenciamento dos registros de vacinação dos animais
 */

/**
 * @openapi
 * /animal-vacinas:
 *   post:
 *     summary: Registrar aplicação de vacina
 *     description: Registra a aplicação de uma vacina em um animal. ADMIN e INSTITUICAO podem realizar esta operação.
 *     tags:
 *       - Animal-Vacinas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - id_animal
 *               - id_vacina
 *               - data_aplicacao
 *             properties:
 *               id_animal:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *               id_vacina:
 *                 type: integer
 *                 minimum: 1
 *                 example: 2
 *               data_aplicacao:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-11-19T10:00:00.000Z"
 *     responses:
 *       201:
 *         description: Aplicação registrada com sucesso
 *       400:
 *         description: Dados inválidos ou erro ao registrar aplicação
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição sem vínculo válido
 */
router.post("/", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.criar(req, res)
);

/**
 * @openapi
 * /animal-vacinas:
 *   get:
 *     summary: Listar registros de vacinação
 *     description: Retorna os registros de vacinação. ADMIN consulta todos os registros; INSTITUICAO e ADOTANTE possuem consultas restritas aos seus vínculos.
 *     tags:
 *       - Animal-Vacinas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de registros de vacinação
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Usuário sem vínculo válido para consultar vacinações
 *       500:
 *         description: Erro ao listar registros de vacinação
 */
router.get("/", autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"), (req, res) =>
  controller.listar(req, res)
);

/**
 * @openapi
 * /animal-vacinas/{id}:
 *   get:
 *     summary: Buscar registro de vacinação por ID
 *     description: Busca um registro de vacinação. O acesso respeita os vínculos do usuário autenticado.
 *     tags:
 *       - Animal-Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do registro de vacinação
 *     responses:
 *       200:
 *         description: Registro de vacinação encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Usuário sem vínculo válido para consultar vacinações
 *       404:
 *         description: Registro de vacinação não encontrado
 */
router.get(
  "/:id",
  autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"),
  (req, res) => controller.buscarPorId(req, res)
);

/**
 * @openapi
 * /animal-vacinas/{id}:
 *   put:
 *     summary: Atualizar registro de vacinação
 *     description: Atualiza os dados de um registro de vacinação. Todos os campos são opcionais. ADMIN e INSTITUICAO podem realizar esta operação.
 *     tags:
 *       - Animal-Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do registro de vacinação
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               id_animal:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *               id_vacina:
 *                 type: integer
 *                 minimum: 1
 *                 example: 2
 *               data_aplicacao:
 *                 type: string
 *                 format: date-time
 *                 example: "2026-11-19T10:00:00.000Z"
 *     responses:
 *       200:
 *         description: Registro de vacinação atualizado com sucesso
 *       400:
 *         description: ID ou dados inválidos ou erro ao atualizar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou usuário sem vínculo válido
 */
router.put("/:id", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.atualizar(req, res)
);

/**
 * @openapi
 * /animal-vacinas/{id}:
 *   delete:
 *     summary: Excluir registro de vacinação
 *     description: Exclui um registro de vacinação. ADMIN e INSTITUICAO podem realizar esta operação.
 *     tags:
 *       - Animal-Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do registro de vacinação
 *     responses:
 *       204:
 *         description: Registro de vacinação excluído com sucesso
 *       400:
 *         description: ID inválido ou erro ao excluir
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou usuário sem vínculo válido
 */
router.delete("/:id", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.excluir(req, res)
);

export default router;
