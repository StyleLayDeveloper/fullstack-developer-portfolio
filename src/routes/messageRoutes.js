const express = require("express");
const router = express.Router();

const {
    createMessage,
    getMessages,
    deleteMessage
} = require("../controllers/messageController");

const { requireAdmin } = require("../middleware/authMiddleware");

router.post("/", createMessage);

router.get("/", requireAdmin, getMessages);

router.delete("/:id", requireAdmin, deleteMessage);

module.exports = router;
