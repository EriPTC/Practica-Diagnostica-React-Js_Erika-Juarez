import express from 'express';
import upload from '../utils/cloudinaryConfig.js';
import bannerController from '../controller/BannersController.js';

const router = express.Router();

router.route('/')
    .get(bannerController.getBanners)   
    .post(upload.single('image'), bannerController.insertBanner);
    //single 1 imagen
    //array varias imagenes .array('images', 5) 5 cantidad de imagenes a subir
    //fields para subir campos y archivos {name: 'pdf', maxCount: 1}])

router.route('/:id')
    .delete(bannerController.deleteBanner)
    .put(upload.single('image'), bannerController.updateBanner);


export default router;
