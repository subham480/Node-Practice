const express = require("express");
const router = express.Router();
const controller = require("../controllers/applications.controller");

router.get("/", controller.getAllApplications);
// router.get("/stats", controller.getStats);
router.get("/:id", controller.getApplicationById);
router.post("/", controller.createApplication);
// router.put("/:id", controller.updateApplication);
// router.delete("/:id", controller.deleteApplication);

module.exports = router;
