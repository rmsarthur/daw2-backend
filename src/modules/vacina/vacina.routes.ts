
import { Router } from "express";
import { VacinaController } from "./vacina.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new VacinaController();

router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Vacinas
 *     description: Gerenciamento das vacinas disponíveis
 */

/**
 * @openapi
 * /vacinas:
 *   post:
 *     summary: Cadastrar vacina
 *     description: Cadastra uma nova vacina. Acesso permitido para ADMIN e INSTITUICAO.
 *     tags:
 *       - Vacinas
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *             properties:
 *               nome:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 150
 *                 example: "Antirrábica"
 *     responses:
 *       201:
 *         description: Vacina cadastrada com sucesso
 *       400:
 *         description: Dados inválidos ou erro ao cadastrar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 */
router.post(
  "/",
  autorizar("ADMIN", "INSTITUICAO"),
  (req, res) => controller.criar(req, res)
);

/**
 * @openapi
 * /vacinas:
 *   get:
 *     summary: Listar vacinas
 *     description: Retorna todas as vacinas cadastradas. Disponível para todos os usuários autenticados.
 *     tags:
 *       - Vacinas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de vacinas retornada com sucesso
 *       401:
 *         description: Não autenticado
 */
router.get("/", (req, res) => controller.listar(req, res));

/**
 * @openapi
 * /vacinas/{id}:
 *   get:
 *     summary: Buscar vacina por ID
 *     tags:
 *       - Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID da vacina
 *     responses:
 *       200:
 *         description: Vacina encontrada
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autenticado
 *       404:
 *         description: Vacina não encontrada
 */
router.get("/:id", (req, res) => controller.buscarPorId(req, res));

/**
 * @openapi
 * /vacinas/{id}:
 *   put:
 *     summary: Atualizar vacina
 *     description: Atualiza os dados de uma vacina. Todos os campos são opcionais.
 *     tags:
 *       - Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID da vacina
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               nome:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 150
 *                 example: "Antirrábica"
 *     responses:
 *       200:
 *         description: Vacina atualizada com sucesso
 *       400:
 *         description: ID ou dados inválidos
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Vacina não encontrada
 */
router.put(
  "/:id",
  autorizar("ADMIN", "INSTITUICAO"),
  (req, res) => controller.atualizar(req, res)
);

/**
 * @openapi
 * /vacinas/{id}:
 *   delete:
 *     summary: Excluir vacina
 *     description: Exclui uma vacina. Acesso permitido para ADMIN e INSTITUICAO.
 *     tags:
 *       - Vacinas
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID da vacina
 *     responses:
 *       204:
 *         description: Vacina excluída com sucesso
 *       400:
 *         description: ID inválido ou erro ao excluir
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 */
router.delete(
  "/:id",
  autorizar("ADMIN", "INSTITUICAO"),
  (req, res) => controller.excluir(req, res)
);

export default router;
