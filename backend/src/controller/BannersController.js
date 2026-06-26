//librerias: v2 Cloudinary, Multer, Multer-storage-cloudinary
//npm i cloudinary multer multer-storage-cloudinary --force
// todas las librerias que se instalen de ahora en adelante se deben instalar con --force para evitar conflictos con las versiones de mongoose y mongodb
import bannerModel from "../models/Banners.js";
import { v2 as cloudinary } from "cloudinary";

const BannersController = {};

BannersController.getBanners = async (req, res) => {
  try {
    const banners = await bannerModel.find();
    return res.status(200).json(banners);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

BannersController.insertBanner = async (req, res) => {
  try {
    const { title, subtitle } = req.body;
    const newBanner = new bannerModel({
      title,
      subtitle,
      image: req.file.path,
      public_id: req.file.filename,
    });
    await newBanner.save();
    return res.status(200).json(newBanner);
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

BannersController.deleteBanner = async (req, res) => {
  try {
    const bannerFound = await bannerModel.findById(req.params.id);
    // Eliminar la imagen de Cloudinary

    await cloudinary.uploader.destroy(bannerFound.public_id);

    await bannerModel.findByIdAndDelete(req.params.id);

    return res.status(200).json({ message: "Banner deleted" });
  } catch (error) {
    console.log("error" + error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


BannersController.updateBanner = async (req, res) => {
    try {
        const { title, subtitle } = req.body;

        //idificar a quien se actualiza
        const bannerFound = await bannerModel.findById(req.params.id);
        
        const updatedData = {
            title,
            subtitle
        };

        //actualizar la imagen si se sube una nueva
        if (req.file) {
            //eliminar la imagen anterior de Cloudinary
            await cloudinary.uploader.destroy(bannerFound.public_id);

            //subir la nueva imagen a Cloudinary
            updatedData.image = req.file.path;
            updatedData.public_id = req.file.filename;
        }



        const updatedBanner = await bannerModel.findByIdAndUpdate(
            req.params.id,
            updatedData,
            { new: true }
        );

        return res.status(200).json(updatedBanner);

    } catch (error) {
        console.log("error" + error);
        return res.status(500).json({ message: "Internal server error" });
    }
}


export default BannersController;