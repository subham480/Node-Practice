const express = require("express");
const router = express.Router();
const controller = require("../controllers/applications.controller");

/**
 * @swagger
 * components:
 *   schemas:
 *     Application:
 *       type: object
 *       properties:
 *         id:
 *           type: integer
 *           example: 1
 *         company:
 *           type: string
 *           example: Google
 *         role:
 *           type: string
 *           example: Frontend Developer
 *         status:
 *           type: string
 *           example: Applied
 *         appliedDate:
 *           type: string
 *           example: "2026-12-01"
 *     ApplicationInput:
 *       type: object
 *       required: [company, role]
 *       properties:
 *         company:
 *           type: string
 *           example: Google
 *         role:
 *           type: string
 *           example: Frontend Developer
 *         status:
 *           type: string
 *           example: Applied
 *         appliedDate:
 *           type: string
 *           example: "2026-12-01"
 */

/**
 * @swagger
 * /applications:
 *   get:
 *     summary: Get all job applications
 *     tags: [Applications]
 *     responses:
 *       200:
 *         description: List of applications
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Application'
 */
router.get("/", controller.getAllApplications);

/**
 * @swagger
 * /applications/stats:
 *   get:
 *     summary: Get statistics about applications
 *     tags: [Applications]
 *     responses:
 *       200:
 *         description: Application statistics
 */
router.get("/stats", controller.getStats);

/**
 * @swagger
 * /applications/{id}:
 *   get:
 *     summary: Get one application by ID
 *     tags: [Applications]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: The application
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Application'
 *       404:
 *         description: Application not found
 */
router.get("/:id", controller.getApplicationById);

/**
 * @swagger
 * /applications:
 *   post:
 *     summary: Create a new application
 *     tags: [Applications]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApplicationInput'
 *     responses:
 *       201:
 *         description: Application created
 *       400:
 *         description: Invalid input
 */
router.post("/", controller.createApplication);

/**
 * @swagger
 * /applications/{id}:
 *   put:
 *     summary: Update an application
 *     tags: [Applications]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ApplicationInput'
 *     responses:
 *       200:
 *         description: Application updated
 *       404:
 *         description: Application not found
 */
router.put("/:id", controller.updateApplication);

/**
 * @swagger
 * /applications/{id}:
 *   delete:
 *     summary: Delete an application
 *     tags: [Applications]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Application deleted
 *       404:
 *         description: Application not found
 */
router.delete("/:id", controller.deleteApplication);

module.exports = router;
