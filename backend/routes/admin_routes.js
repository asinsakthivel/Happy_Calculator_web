const express = require("express");
const { registerAdmin } = require("../controller/admin_controller");

const router = express.Router();
router.post("/register", registerAdmin);

module.exports = router;
