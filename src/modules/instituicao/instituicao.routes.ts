
import { Router } from "express";
import { InstituicaoController } from "./instituicao.controller.js";
import { autenticar, autorizar } from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new InstituicaoController();

router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Instituições
 *     description: Gerenciamento de instituições de adoção
 */

/**
 * @openapi
 * /instituicoes:
 *   post:
 *     summary: Cadastrar instituição
 *     description: Cadastra uma nova instituição. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Instituições
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cnpj
 *               - razao_social
 *               - endereco
 *             properties:
 *               cnpj:
 *                 type: string
 *                 minLength: 14
 *                 maxLength: 14
 *                 example: "12345678000199"
 *               razao_social:
 *                 type: string
 *                 maxLength: 200
 *                 example: "Instituto Patas Felizes"
 *               endereco:
 *                 type: string
 *                 maxLength: 255
 *                 example: "Rua das Flores, 123"
 *               foto:
 *                 type: string
 *                 maxLength: 500
 *                 example: "https://exemplo.com/foto.jpg"
 *     responses:
 *       201:
 *         description: Instituição cadastrada com sucesso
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
 * /instituicoes:
 *   get:
 *     summary: Listar instituições
 *     description: Retorna todas as instituições cadastradas.
 *     tags:
 *       - Instituições
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de instituições
 *       401:
 *         description: Não autenticado
 */
router.get("/", (req, res) => controller.listar(req, res));

/**
 * @openapi
 * /instituicoes/{id}:
 *   get:
 *     summary: Buscar instituição por ID
 *     tags:
 *       - Instituições
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da instituição
 *     responses:
 *       200:
 *         description: Instituição encontrada
 *       401:
 *         description: Não autenticado
 *       404:
 *         description: Instituição não encontrada
 */
router.get("/:id", (req, res) => controller.buscarPorId(req, res));

/**
 * @openapi
 * /instituicoes/{id}:
 *   put:
 *     summary: Atualizar instituição
 *     description: Atualiza os dados de uma instituição. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Instituições
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da instituição
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cnpj:
 *                 type: string
 *                 minLength: 14
 *                 maxLength: 14
 *                 example: "12345678000199"
 *               razao_social:
 *                 type: string
 *                 maxLength: 200
 *                 example: "Instituto Patas Felizes"
 *               endereco:
 *                 type: string
 *                 maxLength: 255
 *                 example: "Rua das Flores, 123"
 *               foto:
 *                 type: string
 *                 maxLength: 500
 *                 example: "https://exemplo.com/foto.jpg"
 *     responses:
 *       200:
 *         description: Instituição atualizada com sucesso
 *       400:
 *         description: Dados inválidos ou erro ao atualizar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado. Apenas ADMIN pode atualizar.
 */
router.put("/:id", autorizar("ADMIN"), (req, res) =>
  controller.atualizar(req, res)
);

/**
 * @openapi
 * /instituicoes/{id}:
 *   delete:
 *     summary: Excluir instituição
 *     description: Exclui uma instituição. Acesso exclusivo para ADMIN.
 *     tags:
 *       - Instituições
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *         description: ID da instituição
 *     responses:
 *       204:
 *         description: Instituição excluída com sucesso
 *       400:
 *         description: Erro ao excluir instituição
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado. Apenas ADMIN pode excluir.
 */
router.delete("/:id", autorizar("ADMIN"), (req, res) =>
  controller.excluir(req, res)
);

export default router;
