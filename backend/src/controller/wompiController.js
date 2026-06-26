import fecth from "node-fetch";
import { config } from "../../config.js";
import { response } from "express";
 
const wompiController = {}
 
wompiController.generarToken = async(req, res) =>{
    try
    {
        const reponse = await fetch ("https://id.wompi.sv/connect/token",{
            method: "POST" ,
            headers: {
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: new URLSearchParams({
                grant_type: config.wompi.grant_type,
                audience: config.wompi.audience,
                client_id: config.wompi.client_id,
                client_secret: config.wompi.client_secret
            })
        } )
 
        if(!response.ok)
        {
            const error = await response.text();
            return res.status(500).json({message: error});
        }
        const data = await response.json();
        return res.status(200).json(data);
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json({message: "Error al generar el token"});
    }                                                                                                                                                                                                                                                                                                                                                          
};
 
// Transacción de prueba
wompiController.paymentTest = async(req, res) =>{
    try
    {
        const {token, formData } = req.body;
        const response = await fetch("https://api.wompi.sv/TransaccionCompra/TokenizadaSin3Ds",{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                Authorization : `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        })
    }
    catch(error)
    {
        console.log(error);
        return res.status(500).json(error);
    }
}


//transacción real
wompiController.payment3DS = async(req, res) =>{
    try
    {
        const {token, formData } = req.body;

        const response = await fetch("https://api.wompi.sv/TransaccionCompra/3Ds",{
            method: "POST",
            headers:{
                "Content-Type": "application/json",
                Authorizaruib : `Bearer ${token}`
            },
            body: JSON.stringify(formData)
        })

        if(!response)
        {
            const error = await response.text();
            return res.status(500).json({message: error});
        }

        const data = await response.json();
        return res.status(200).json(data);
    } 
    catch(error)
    {
        console.log(error);
        return res.status(500).json({message: "Internal Server Error"});
    }
}


export default wompiController;