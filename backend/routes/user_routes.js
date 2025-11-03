const express = require("express");
const { registerUser } = require("../controller/user_controller");

const router = express.Router();
router.post("/register", registerUser);

module.exports = router;
