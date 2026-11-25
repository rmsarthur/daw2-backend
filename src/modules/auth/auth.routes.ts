import { Router } from "express";
import { AuthController } from "./auth.controller.js";
import {
  autenticar,
  autorizar,
} from "../../middlewares/auth.middleware.js";

const router = Router();
const controller = new AuthController();

/**
 * @openapi
 * tags:
 *   - name: Autenticação
 *     description: Cadastro de usuários e autenticação na API.
 */

/**
 * @openapi
 * /auth/registrar-admin:
 *   post:
 *     summary: Registrar administrador
 *     description: Apenas usuários ADMIN podem executar esta operação.
 *     tags: [Autenticação]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha]
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               senha:
 *                 type: string
 *                 minLength: 6
 *     responses:
 *       201:
 *         description: Administrador cadastrado.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Token ausente ou inválido.
 *       403:
 *         description: Usuário sem permissão.
 */
router.post(
  "/registrar-admin",
  autenticar,
  autorizar("ADMIN"),
  controller.registrarAdmin.bind(controller)
);

/**
 * @openapi
 * /auth/registrar-instituicao:
 *   post:
 *     summary: Registrar usuário de instituição
 *     description: Apenas ADMIN pode executar esta operação.
 *     tags: [Autenticação]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nome, email, senha, id_instituicao]
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               senha:
 *                 type: string
 *                 minLength: 6
 *               id_instituicao:
 *                 type: integer
 *                 minimum: 1
 *     responses:
 *       201:
 *         description: Usuário cadastrado.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Token ausente ou inválido.
 *       403:
 *         description: Usuário sem permissão.
 */
router.post(
  "/registrar-instituicao",
  autenticar,
  autorizar("ADMIN"),
  controller.registrar.bind(controller)
);

/**
 * @openapi
 * /auth/registrar-adotante:
 *   post:
 *     summary: Registrar adotante
 *     description: Cadastro público de um adotante.
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nome
 *               - email
 *               - senha
 *               - cpf
 *               - endereco
 *               - tipo_residencia
 *               - possui_animais
 *               - quantidade_animais
 *             properties:
 *               nome:
 *                 type: string
 *               email:
 *                 type: string
 *                 format: email
 *               senha:
 *                 type: string
 *                 minLength: 6
 *               cpf:
 *                 type: string
 *                 example: "12345678909"
 *               endereco:
 *                 type: string
 *               tipo_residencia:
 *                 type: string
 *                 enum: [CASA, APARTAMENTO, CHACARA, OUTRO]
 *               possui_animais:
 *                 type: boolean
 *               quantidade_animais:
 *                 type: integer
 *                 minimum: 0
 *               tipos_animais:
 *                 type: string
 *     responses:
 *       201:
 *         description: Adotante cadastrado.
 *       400:
 *         description: Dados inválidos.
 */
router.post(
  "/registrar-adotante",
  controller.registrarAdotante.bind(controller)
);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Realizar login
 *     description: Autentica ADMIN, INSTITUICAO e ADOTANTE.
 *     tags: [Autenticação]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, senha]
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *               senha:
 *                 type: string
 *     responses:
 *       200:
 *         description: Login realizado.
 *       400:
 *         description: Dados inválidos.
 *       401:
 *         description: Credenciais inválidas.
 */
router.post(
  "/login",
  controller.login.bind(controller)
);

export default router;