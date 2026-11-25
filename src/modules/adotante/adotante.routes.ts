
import { Router } from "express";
import { AdotanteController } from "./adotante.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new AdotanteController();

router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Adotantes
 *     description: Gerenciamento dos adotantes cadastrados
 */

/**
 * @openapi
 * /adotantes:
 *   post:
 *     summary: Cadastrar adotante
 *     description: Cadastra um novo adotante. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Adotantes
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cpf
 *               - nome
 *               - endereco
 *               - tipo_residencia
 *               - possui_animais
 *               - quantidade_animais
 *             properties:
 *               cpf:
 *                 type: string
 *                 minLength: 11
 *                 maxLength: 11
 *                 example: "12345678901"
 *               nome:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *                 example: "Maria Silva"
 *               endereco:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 255
 *                 example: "Rua das Flores, 123"
 *               tipo_residencia:
 *                 type: string
 *                 enum:
 *                   - CASA
 *                   - APARTAMENTO
 *                   - CHACARA
 *                   - OUTRO
 *                 example: "CASA"
 *               possui_animais:
 *                 type: boolean
 *                 example: true
 *               quantidade_animais:
 *                 type: integer
 *                 minimum: 0
 *                 example: 2
 *               tipos_animais:
 *                 type: string
 *                 nullable: true
 *                 example: "Cachorros e gatos"
 *     responses:
 *       201:
 *         description: Adotante cadastrado com sucesso
 *       400:
 *         description: Dados inválidos ou erro ao cadastrar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado. Apenas ADMIN pode cadastrar.
 */
router.post("/", autorizar("ADMIN"), (req, res) =>
  controller.criar(req, res)
);

/**
 * @openapi
 * /adotantes:
 *   get:
 *     summary: Listar adotantes
 *     description: Retorna todos os adotantes cadastrados. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Adotantes
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de adotantes retornada com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 */
router.get("/", autorizar("ADMIN"), (req, res) =>
  controller.listar(req, res)
);

/**
 * @openapi
 * /adotantes/{id}:
 *   get:
 *     summary: Buscar adotante por ID
 *     tags:
 *       - Adotantes
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do adotante
 *     responses:
 *       200:
 *         description: Adotante encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Adotante não encontrado
 */
router.get("/:id", autorizar("ADMIN"), (req, res) =>
  controller.buscarPorId(req, res)
);

/**
 * @openapi
 * /adotantes/{id}:
 *   put:
 *     summary: Atualizar adotante
 *     description: Atualiza os dados de um adotante. Todos os campos são opcionais. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Adotantes
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do adotante
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cpf:
 *                 type: string
 *                 minLength: 11
 *                 maxLength: 11
 *                 example: "12345678901"
 *               nome:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 200
 *                 example: "Maria Silva"
 *               endereco:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 255
 *                 example: "Rua das Flores, 123"
 *               tipo_residencia:
 *                 type: string
 *                 enum:
 *                   - CASA
 *                   - APARTAMENTO
 *                   - CHACARA
 *                   - OUTRO
 *                 example: "CASA"
 *               possui_animais:
 *                 type: boolean
 *                 example: true
 *               quantidade_animais:
 *                 type: integer
 *                 minimum: 0
 *                 example: 2
 *               tipos_animais:
 *                 type: string
 *                 nullable: true
 *                 example: "Cachorros e gatos"
 *     responses:
 *       200:
 *         description: Adotante atualizado com sucesso
 *       400:
 *         description: ID ou dados inválidos ou erro ao atualizar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 */
router.put("/:id", autorizar("ADMIN"), (req, res) =>
  controller.atualizar(req, res)
);

/**
 * @openapi
 * /adotantes/{id}:
 *   delete:
 *     summary: Excluir adotante
 *     description: Exclui um adotante. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Adotantes
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do adotante
 *     responses:
 *       204:
 *         description: Adotante excluído com sucesso
 *       400:
 *         description: ID inválido ou erro ao excluir
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado
 */
router.delete("/:id", autorizar("ADMIN"), (req, res) =>
  controller.excluir(req, res)
);

export default router;
