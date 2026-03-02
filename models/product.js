import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
    productId:{
        type: String,
        required: true,
        unique: true

    },
    name: {
        type: String,
        required: true
    },

    altName:{
        type:[String],
        required: false,
        default: []
    },
    price: {
        type: Number,
        required: true
    },
    labelPrice:{
        type: Number,
        required: true
    },
    description: {
        type: String,
        required: false
    },
    images: {
        type: [String],
        required: true,
        default: ["/images/default-product1.png","/images/default-product2.png"]
    }
    ,
    brand: {
        type: String,
        required: false

    },

    model: {
        type: String,
        required: false
    },
    category: {
        type: String,
        required: true
    },

    isAvailable: {
        type: Boolean,
        default: true,
        required: true

    },
    stock: {
        type: Number,
        required: true,
        default: 0
    }
    
    ,
    







},{timestamps: true})

const Product = mongoose.model("Product", productSchema);
export default Product;