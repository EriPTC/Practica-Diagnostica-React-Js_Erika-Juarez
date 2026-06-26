import cartModel from "../models/cart.js";
import productsModel from "../models/products.js";
 
//Array de funciones
const cartController = {};
 
 
//SELECT
cartController.getAllCarts = async (req, res) => {
    try
    {
        const carts = await cartModel.find()
        // POPULATE es como el JOIN de SQL
        // populate se divide en dos partes (id, {campos que quiero traer})
        // En campos que quiero traer tengo que poner espacio para ingresar los campos que quiero poner
        // Asi como si no pongo nada me traera todos los campos que tenga ese registro
        .populate("customerId", "name email")
        // con poupulate si qeuremos informacion de un array para traerla debemos de ingresar a su tabla y de ahi poner el nombre
        // de su campo id
        .populate("products.productId", "name");
        return res.status(200).json(carts);
    }
    catch(error)
    {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}
 
//SELECT BY ID
cartController.getCartById = async (req, res) => {
    try
    {
        const cart = await cartModel.findById(req.params.id)
        .populate("customerId", "name email")
        .populate("products.productId", "name");
        return res.status(200).json(cart);
    }
    catch(error)
    {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}
 
// INSERT
cartController.insertCart = async (req, res) => {
    try
    {
        // #1 Solicito los datos a guardar
        const {customerId, products, status } = req.body;
 
        // #2 Calculamos el subotal y el total (En este caso pro que es un carrito)
 
        // Variable para guardar el total del carrito
        let total = 0;
 
        //Areglo de productos
        let newProducts = []
 
        // De toddos los products que me envie el frontend
        // los voy a recorrer de uno en uno
        // y voy a calcular el total y el subtotal
 
        for(let i = 0; i < products.length; i++)
        {
            // Buscar el producto en la base de datos
            const productsFound = await productsModel.findById(products[i].productId);
 
            // Calcular el subtotal
            const subtotal = productsFound.price * products[i].quantity;
 
            // Calcular el total y cuanto llevamos
            total += subtotal;
 
            //total = total + subtotal;
 
            //Guardamos el producto junto el subtotal capturado
            newProducts.push({
                productId: products[i].productId,
                quantity: products[i].quantity,
                subtotal: subtotal
            })
        }
        // Guardar en la base de datos
            const newCart = new cartModel({
                customerId,
                products: newProducts,
                total,
                status
            })
             
            await newCart.save();
            return res.status(200).json({message: "Cart created"});
    }
    catch(error)
    {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}
 
//UPDATED
cartController.updateCart = async (req, res) => {
    try
    {
        // #1 Solicitamos los nuevos datos
        const { customerId, products, status } = req.body;
 
        ///////// Calculo del subtotal y total
        let total = 0;
 
        let newProducts = [];
 
        //Recorrer todos los productos para calcular el subtotal a cada uno}
        for(let i = 0; i < products.length; i++)
        {
            // Buscar el producto en la base de datos
            const productFound = await productsModel.findById(products[i].productId);
 
            // Calcular el subtotal
            const subtotal = productFound.price * products[i].quantity;
 
            //Calculamos el total
            total += subtotal;
           
            //Guardamos el producto junto el subtotal capturado
            newProducts.push({
                productId: products[i].productId,
                quantity: products[i].quantity,
                subtotal: subtotal
            })
        }
 
        // Actualizar todo en la base de datos
        const updatedCart =  await cartModel.findByIdAndUpdate(
            req.params.id,
            {
                customerId,
                products: newProducts,
                total,
                status
            },
            {
                new: true
            }
        )
        return res.status(200).json({message: "Cart updated"});
    }
    catch(error)
    {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}
 
// DELETE
cartController.deleteCart = async (req, res) => {
    try
    {
        const cart = await cartModel.findByIdAndDelete(req.params.id);
        if(!cart)
        {
            return res.status(404).json({message: "Cart not found"});
        }
        return res.status(200).json({message: "Cart deleted"});
    }
    catch(error)
    {
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}
 
export default cartController;