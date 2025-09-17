const express = require("express");
const { getItems, addItem } = require("../controller/itemController");

const router = express.Router();

router.get("/", getItems);
router.post("/", addItem);

module.exports = router;
