const express = require('express')
const { GetProduct, PostProduct, PostProducts, PutProduct, PatchProduct, DelProduct } = require('../Controller/productController')
const router = express.Router()

router.get('/getproduct',GetProduct)
router.post('/postproduct',PostProduct)
router.post('/postproducts',PostProducts)
router.put('/putproduct/:id',PutProduct)
router.patch('/patchproduct/:id',PatchProduct)
router.delete('/deleteproduct/:id',DelProduct)

module.exports = router