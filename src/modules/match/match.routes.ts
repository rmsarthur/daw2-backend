
import { Router } from "express";
import * as controller from "./match.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();

// Todas as rotas exigem autenticação
router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Matches
 *     description: Gerenciamento das solicitações de adoção
 */

/**
 * @openapi
 * /matches:
 *   post:
 *     summary: Criar solicitação de adoção
 *     description: Cria uma solicitação de adoção para um animal. O adotante autenticado utiliza seu próprio cadastro.
 *     tags: [Matches]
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
 *             properties:
 *               id_animal:
 *                 type: integer
 *                 example: 1
 *               id_adotante:
 *                 type: integer
 *                 description: ID do adotante, utilizado quando a solicitação é criada por um administrador.
 *                 example: 2
 *     responses:
 *       201:
 *         description: Solicitação criada com sucesso.
 *       400:
 *         description: Dados inválidos ou solicitação não permitida.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Usuário sem permissão.
 */
router.post(
  "/",
  autorizar("ADMIN", "ADOTANTE"),
  controller.criar
);

/**
 * @openapi
 * /matches:
 *   get:
 *     summary: Listar solicitações de adoção
 *     description: Administradores visualizam todas as solicitações. Instituições visualizam as solicitações relacionadas aos seus animais. Adotantes visualizam suas próprias solicitações.
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de solicitações retornada com sucesso.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Usuário sem vínculo necessário.
 *       500:
 *         description: Erro ao listar solicitações.
 */
router.get(
  "/",
  autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"),
  controller.listar
);

/**
 * @openapi
 * /matches/animais-aprovados:
 *   get:
 *     summary: Listar IDs dos animais com adoção aprovada
 *     description: Retorna os IDs dos animais que possuem uma solicitação de adoção aprovada.
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de IDs dos animais aprovados.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: integer
 *               example: [1, 3, 5]
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Usuário sem permissão.
 *       500:
 *         description: Erro ao listar animais aprovados.
 */
router.get(
  "/animais-aprovados",
  autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"),
  controller.listarAnimaisAprovados
);

/**
 * @openapi
 * /matches/{id}:
 *   get:
 *     summary: Buscar solicitação por ID
 *     description: Busca uma solicitação específica. Instituições e adotantes só podem acessar solicitações às quais possuem acesso.
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da solicitação.
 *         schema:
 *           type: integer
 *         example: 1
 *     responses:
 *       200:
 *         description: Solicitação encontrada.
 *       400:
 *         description: ID inválido.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Usuário sem permissão.
 *       404:
 *         description: Solicitação não encontrada ou sem acesso.
 */
router.get(
  "/:id",
  autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"),
  controller.buscarPorId
);

/**
 * @openapi
 * /matches/{id}/status:
 *   patch:
 *     summary: Atualizar status de uma solicitação
 *     description: Atualiza o status de uma solicitação de adoção. Permitido para administradores e instituições.
 *     tags: [Matches]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da solicitação.
 *         schema:
 *           type: integer
 *         example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum:
 *                   - PENDENTE
 *                   - EM_ANDAMENTO
 *                   - APROVADO
 *                   - CANCELADO
 *                 example: APROVADO
 *     responses:
 *       200:
 *         description: Status atualizado com sucesso.
 *       400:
 *         description: ID ou status inválido, ou erro ao atualizar solicitação.
 *       401:
 *         description: Usuário não autenticado.
 *       403:
 *         description: Usuário sem permissão.
 */
router.patch(
  "/:id/status",
  autorizar("ADMIN", "INSTITUICAO"),
  controller.atualizarStatus
);

export default router;
