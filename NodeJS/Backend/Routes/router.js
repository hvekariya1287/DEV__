const express = require('express')
const { getProduct, postProduct } = require('../Controller/productController')
const router = express.Router()

router.get('/getproduct',getProduct)
router.post('/postpro',postProduct)

module.exports = router

