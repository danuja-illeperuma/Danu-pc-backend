import express from 'express'
import { getAllProducts,createProduct,DeleteProduct, getProductById, updateProduct } from '../controllers/productController.js';



const productRouter = express.Router();

productRouter.get('/', getAllProducts);

productRouter.get('/search',(req,res)=>{
    res.json({message:"searching products"})
})


productRouter.get('/:productId', getProductById);

productRouter.post('/', createProduct);

productRouter.delete('/:productId', DeleteProduct);

productRouter.put('/:productId',updateProduct);


export default productRouter;

