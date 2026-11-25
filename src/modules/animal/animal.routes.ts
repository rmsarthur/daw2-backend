
import { Router } from "express";
import { AnimalController } from "./animal.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new AnimalController();

router.use(autenticar);

/**
 * @openapi
 * tags:
 *   - name: Animais
 *     description: Gerenciamento dos animais disponíveis para adoção
 */

/**
 * @openapi
 * /animais:
 *   post:
 *     summary: Cadastrar animal
 *     description: Cadastra um animal. ADMIN e INSTITUICAO podem realizar esta operação. A instituição só pode cadastrar animais vinculados a ela.
 *     tags:
 *       - Animais
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - tipo
 *               - id_instituicao
 *             properties:
 *               raca:
 *                 type: string
 *                 nullable: true
 *                 maxLength: 100
 *                 example: "Labrador"
 *               tipo:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 50
 *                 example: "Cachorro"
 *               data_nascimento:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *                 example: "2023-05-10T00:00:00.000Z"
 *               detalhes:
 *                 type: string
 *                 nullable: true
 *                 example: "Animal dócil e brincalhão."
 *               foto:
 *                 type: string
 *                 maxLength: 500
 *                 nullable: true
 *                 example: "https://exemplo.com/cachorro.jpg"
 *               id_instituicao:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *     responses:
 *       201:
 *         description: Animal cadastrado com sucesso
 *       400:
 *         description: Dados inválidos ou erro ao cadastrar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição não vinculada ao usuário
 */
router.post("/", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.criar(req, res)
);

/**
 * @openapi
 * /animais:
 *   get:
 *     summary: Listar animais
 *     description: Lista os animais cadastrados. Instituições visualizam apenas os próprios animais.
 *     tags:
 *       - Animais
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de animais retornada com sucesso
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição não vinculada ao usuário
 *       500:
 *         description: Erro interno ao listar animais
 */
router.get("/", autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"), (req, res) =>
  controller.listar(req, res)
);

/**
 * @openapi
 * /animais/{id}:
 *   get:
 *     summary: Buscar animal por ID
 *     description: Busca um animal pelo seu identificador. Instituições só podem acessar seus próprios animais.
 *     tags:
 *       - Animais
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do animal
 *     responses:
 *       200:
 *         description: Animal encontrado
 *       400:
 *         description: ID inválido
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição não vinculada ao usuário
 *       404:
 *         description: Animal não encontrado
 */
router.get("/:id", autorizar("ADMIN", "INSTITUICAO", "ADOTANTE"), (req, res) =>
  controller.buscarPorId(req, res)
);

/**
 * @openapi
 * /animais/{id}:
 *   put:
 *     summary: Atualizar animal
 *     description: Atualiza os dados de um animal. Todos os campos são opcionais. Instituições só podem atualizar seus próprios animais.
 *     tags:
 *       - Animais
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do animal
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               raca:
 *                 type: string
 *                 nullable: true
 *                 maxLength: 100
 *                 example: "Labrador"
 *               tipo:
 *                 type: string
 *                 minLength: 1
 *                 maxLength: 50
 *                 example: "Cachorro"
 *               data_nascimento:
 *                 type: string
 *                 format: date-time
 *                 nullable: true
 *                 example: "2023-05-10T00:00:00.000Z"
 *               detalhes:
 *                 type: string
 *                 nullable: true
 *                 example: "Animal dócil e brincalhão."
 *               foto:
 *                 type: string
 *                 maxLength: 500
 *                 nullable: true
 *                 example: "https://exemplo.com/cachorro.jpg"
 *               id_instituicao:
 *                 type: integer
 *                 minimum: 1
 *                 example: 1
 *     responses:
 *       200:
 *         description: Animal atualizado com sucesso
 *       400:
 *         description: ID inválido, dados inválidos ou erro ao atualizar
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição não vinculada ao usuário
 */
router.put("/:id", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.atualizar(req, res)
);

/**
 * @openapi
 * /animais/{id}:
 *   delete:
 *     summary: Excluir animal
 *     description: Exclui um animal. Instituições só podem excluir seus próprios animais.
 *     tags:
 *       - Animais
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *           minimum: 1
 *         description: ID do animal
 *     responses:
 *       204:
 *         description: Animal excluído com sucesso
 *       400:
 *         description: ID inválido ou erro ao excluir
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Acesso negado ou instituição não vinculada ao usuário
 */
router.delete("/:id", autorizar("ADMIN", "INSTITUICAO"), (req, res) =>
  controller.excluir(req, res)
);

export default router;
