/**
 * @swagger
 * tags:
 *   name: Auth
 *   description: Authentication endpoints
 */

/**
 * @swagger
 * components:
 *   schemas:
 *     RegisterRequest:
 *       type: object
 *       required:
 *         - businessName
 *         - businessType
 *         - country
 *         - currency
 *       properties:
 *         businessName:
 *           type: string
 *           example: My Retail Store
 *         businessType:
 *           type: string
 *           example: RETAIL
 *         businessEmail:
 *           type: string
 *           format: email
 *           example: store@example.com
 *         businessPhone:
 *           type: string
 *           example: "+911234567890"
 *         country:
 *           type: string
 *           example: India
 *         currency:
 *           type: string
 *           example: INR
 *         timezone:
 *           type: string
 *           example: Asia/Kolkata
 *         owner:
 *           type: object
 *           required:
 *             - firstName
 *             - email
 *             - password
 *           properties:
 *             firstName:
 *               type: string
 *               example: John
 *             lastName:
 *               type: string
 *               example: Doe
 *             email:
 *               type: string
 *               format: email
 *               example: john@example.com
 *             password:
 *               type: string
 *               format: password
 *               minLength: 8
 *               example: secret123
 *             phoneNumber:
 *               type: string
 *               example: "+919876543210"
 *
 *     LoginRequest:
 *       type: object
 *       required:
 *         - email
 *         - password
 *       properties:
 *         email:
 *           type: string
 *           format: email
 *           example: john@example.com
 *         password:
 *           type: string
 *           format: password
 *           example: secret123
 *
 *     AuthTokens:
 *       type: object
 *       properties:
 *         accessToken:
 *           type: string
 *           description: JWT access token (expires in 15 minutes)
 *         refreshToken:
 *           type: string
 *           description: JWT refresh token (expires in 7 days)
 *
 *     LoginResponse:
 *       allOf:
 *         - $ref: '#/components/schemas/AuthTokens'
 *         - type: object
 *           properties:
 *             user:
 *               type: object
 *               properties:
 *                 id:
 *                   type: string
 *                 firstName:
 *                   type: string
 *                 lastName:
 *                   type: string
 *                 email:
 *                   type: string
 *                 businessId:
 *                   type: string
 *                 roleId:
 *                   type: string
 */

/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new business and owner account
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: Business registered successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Business registered successfully
 *                 data:
 *                   allOf:
 *                     - $ref: '#/components/schemas/AuthTokens'
 *                     - type: object
 *                       properties:
 *                         business:
 *                           type: object
 *                           properties:
 *                             id:
 *                               type: string
 *                             businessCode:
 *                               type: string
 *                             businessName:
 *                               type: string
 *                             businessType:
 *                               type: string
 *                             currency:
 *                               type: string
 *                         user:
 *                           type: object
 *                           properties:
 *                             id:
 *                               type: string
 *                             firstName:
 *                               type: string
 *                             lastName:
 *                               type: string
 *                             email:
 *                               type: string
 *       400:
 *         description: Validation error
 *       409:
 *         description: Email already registered
 */

/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login with email and password
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Login successful
 *                 data:
 *                   $ref: '#/components/schemas/LoginResponse'
 *       400:
 *         description: Validation error (missing email or password)
 *       401:
 *         description: Invalid email or password
 *       403:
 *         description: Account is inactive or locked
 */
