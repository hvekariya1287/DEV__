const Product = require('../models/Productschema')

exports.getProduct = async (req,res)=>{
    
try{
    const products = await Product.find()
    res.status(200).json({
        message: 'product fatched successfully',
        products : products
    })
}
catch(error){
    res.status(500).json({
        message: error.message
    })
}  
}

exports.postProduct = async(req,res)=>{
    try{
        const product = new Product(req.body)
        await product.save()

        res.status(200).json({
        message: 'product created successfully',
        product : product
    })
    }

    catch(error){
    res.status(500).json({
        message: error.message
    })
}
}