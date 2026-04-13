const Product = require('../models/productModel')
const bcrypt = require("bcrypt")

// CRUD FUNCTIONS.....

//Get product
exports.GetProduct = async (req, res) => {
    try {
        const products = await Product.find()
        res.status(200).json({
            message: 'Products fetched successfully !!',
            products: products
        })
    }
    catch (error) {
        res.status(500).json({
            error: error.message
        })
    }
}

//Post or Create product
exports.PostProduct = async (req, res) => {
    try {
        let password = req.body.password

        if(!password){  
            return res.status(400).json({
                message : "password required !!"
            })
        }
        const hashedpassword = await bcrypt.hash(password,10)
        req.body.password = hashedpassword;
        
        bodyData = {
            ...req.body,
            password : hashedpassword
        }


        const product = new Product(bodyData)
        await product.save();

        res.status(201).json({
            message: 'Product created successfully !!',
            products: product
        })
    }
    catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
}

// post multiple data 
exports.PostProducts = async (req, res) => {
    try {
 const items = Array.isArray(req.body) ? req.body : [req.body]

        if (!items.length) {
            return res.status(400).json({
                message: "No products provided !!"
            })
        }

        // Ensure every item has a password
        for (const it of items) {
            if (!it.password) {
                return res.status(400).json({
                    message: "password required for every product !!"
                })
            }
        }

        // Hash all passwords
        const hashedItems = await Promise.all(items.map(async (it) => {
            const hashed = await bcrypt.hash(it.password, 10)
            return {
                ...it,
                password: hashed
            }
        }))
    
        const products = await Product.insertMany(hashedItems) 
        res.status(201).json({
            message: 'Multiple Products created successfully !!',
            products: products
        })
    }
    catch (error) {
        res.status(400).json({
            error: error.message
        })
    }
}

//Update Product  --- put product
exports.PutProduct = async (req, res) => {
    try {
        const putproduct = await Product.findOneAndReplace(
            { _id: req.params.id },
            req.body,
            {
                new: true,
                overwrite: true,
                runValidators: true
            })

        res.json({
            message: 'Product put successfully !!',
            products: putproduct
        })
    }
    catch (error) {
        res.json({
            error: error.message
        })
    }
}

//Update Product  --- patch product
exports.PatchProduct = async (req, res) => {
    try {
        const patchproduct = await Product.findByIdAndUpdate(req.params.id, { $set: req.body }, { runValidators: true, new: true })

        if (!patchproduct) {
            res.status(400).json({
                message: 'Product not Found',
            })
        }

        res.json({
            message: 'Product patch successfully !!',
            products: patchproduct
        })
    }
    catch (error) {
        res.json({
            error: error.message
        })
    }
}

//Delete Product 
exports.DelProduct = async (req, res) => {
    try {
        const deleteproduct = await Product.findOneAndDelete(req.params.id)
        res.json({
            message: 'Product delete successfully !!',
            products: deleteproduct
        })
    }
    catch (error) {
        res.json({
            error: error.message
        })
    }
}