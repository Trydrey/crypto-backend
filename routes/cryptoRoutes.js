const express = require("express");
const router = express.Router();

const {
  getAllCrypto,
  getGainers,
  getNewListings,
  createCrypto
} = require("../controllers/cryptoController");

router.get("/crypto", getAllCrypto);
router.get("/crypto/gainers", getGainers);
router.get("/crypto/new", getNewListings);
router.post("/crypto", createCrypto);

module.exports = router;