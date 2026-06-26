import deliveryDriversModel from "../models/deliveryDrivers.js";
import { v2 as cloudinary } from "cloudinary";

const deliveryDriversController = {};

deliveryDriversController.getDeliveryDrivers = async (req, res) => {
    try{
        const deliveryDrivers = await deliveryDriversModel.find();
        return res.status(200).json(deliveryDrivers);

    }catch(error){
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}

deliveryDriversController.getDeliveryDriversById = async (req, res) => {
    try{
        const driver = await deliveryDriversModel.findById(req.params.id);
        if(!driver){
            return res.status(404).json({message: "Delivery driver not found"});
        }

        return res.status(200).json(driver);

    } catch(error){
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}

deliveryDriversController.insertDeliveryDriver = async (req, res) => {
    try{
        //datos a guardar 
        const { name, phone, cars, isActive } = req.body;

            const newDriver = new deliveryDriversModel({
            name,
            phone,
            image: req.file.path,
            public_id: req.file.filename,
            cars,
            isActive
        })
        // guardamos el nuevo conductor
        await newDriver.save();
 
        return res.status(200).json({message: "Conductor de entrega creado correctamente"});

    } catch(error){
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}

deliveryDriversController.deleteDriver = async (req, res) => {
    try{
        const driverFound = await deliveryDriversModel.findById(req.params.id);

        await cloudinary.uploader.destroy(driverFound.public_id);

        const driverDeleted = await deliveryDriversModel.findByIdAndDelete(req.params.id);

        if(!driverDeleted){
            return res.status(404).json({message: "Driver not found"});
        }

        return res.status(200).json({message: "Driver deleted"});



    } catch(error){
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}

deliveryDriversController.updateDriver = async (req, res) => {
    try{
        const { name, phone, cars, isActive } = req.body;

        const diverFound = await deliveryDriversModel.findById(req.params.id);

        const updatedData = {
            name,
            phone,
            cars,
            isActive
        }

        if(req.file){
            await cloudinary.uploader.destroy(diverFound.public_id);    

            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }

        await deliveryDriversModel.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new: true}
        )

        return res.status(200).json({message: "Driver updated"});

    } catch(error){
        console.log("Error" + error);
        return res.status(500).json({message: "Internal server error"}, error);
    }
}

export default deliveryDriversController;