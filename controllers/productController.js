
import Product from "../models/product.js"
import { isAdmin } from "./userController.js"
export async function createProduct(req, res) {
    if (!isAdmin(req)) {
        res.status(403).json({
            message: "Access denied only admin can create products"
        })
        return
    }

    try {
        const existingProduct = await Product.findOne({
            productId: req.body.productId
        })
        if (existingProduct != null) {
            res.status(400).json({
                message: "product already exists"
            })
            return
        }
        const newProduct = new Product({
            productId: req.body.productId,
            name: req.body.name,
            price: req.body.price,
            labelPrice: req.body.labelPrice,
            description: req.body.description,
            images: req.body.images,
            brand: req.body.brand,
            model: req.body.model,
            category: req.body.category,
            isAvailable: req.body.isAvailable,
            stock: req.body.stock,
            altName: req.body.altName
        })

        await newProduct.save()
        res.status(201).json({
            message: "product created successfully",
           
        })

    }
    catch (error) {
        res.status(500).json({
            message: "error of creating product"
        })




    }
}

export async function getAllProducts(req, res) {
    try {
        if (isAdmin(req)) {
            const products = await Product.find();
            res.json(products);
        }
        else {
            const products = await Product.find({ isAvailable: true });
            res.json(products);
        }
    }
    catch (error) {
        res.status(500).json({
            message: "error of fetching products"
        })
    }
}

export async function DeleteProduct(req, res) {
    if (!isAdmin(req)) {
        res.status(403).json({
            message: "Access denied only admin can delete products"
        })
        return
    }

    try {
        await Product.deleteOne({
            productId: req.params.productId

        })
        res.json({
            message: "product deleted successfully"
        })
    }
    catch (error) {
        res.status(500).json({
            message: "error of deleting product"

     })

    }
}

export async function getProductById(req, res) {
    try {
        const product = await Product.findOne({
            productId: req.params.productId
        })
        if (product == null) {
            res.status(404).json({
                message: "product not found"
            })
        }
        else {
            if(product.isAvailable){
                res.json(product)
            }
            else{
                if(isAdmin(req)){
                    res.json(product)
                }
            }
        }
    }
    catch (error) {
        res.status(500).json({
            message: "error of fetching product"
        })
    }
}

export async function updateProduct(req, res) {
    if (!isAdmin(req)) {
        res.status(403).json({
            message: "Access denied only admin can update products"
        })
        return
    }

    try{
        await Product.updateOne({
            productId: req.params.productId
        },
         {
            name: req.body.name,
            price: req.body.price,
            labelPrice: req.body.labelPrice,
            description: req.body.description,
            images: req.body.images,
            brand: req.body.brand,
            model: req.body.model,
            category: req.body.category,
            isAvailable: req.body.isAvailable,
            stock: req.body.stock,
            altName: req.body.altName
            })
         }
         catch(error){
            res.status(500).json({
                message: "error of updating product"
            })
    }
}
