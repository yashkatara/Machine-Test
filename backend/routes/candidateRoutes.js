const express = require("express");

const router = express.Router();

const upload = require(
  "../middleware/uploadMiddleware"
);

const {
  submitCandidate,
} = require(
  "../controllers/candidateController"
);

router.post(
  "/submit",
  upload.array("documents", 10),
  submitCandidate
);

module.exports = router;