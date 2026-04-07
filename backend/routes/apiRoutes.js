const express = require("express")
const multer = require("multer")

const uploadAC = require("../controllers/acController")
const executeTests = require("../controllers/testController")

const router = express.Router()

const upload = multer({dest:"uploads/"})

router.post("/upload-ac", upload.single("file"), uploadAC)

router.post("/execute-tests", executeTests)

module.exports = router