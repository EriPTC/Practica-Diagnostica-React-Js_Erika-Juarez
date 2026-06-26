import express from "express"
import deliveryDriversController from "../controller/deliveryDriversController.js";
import upload from "../utils/cloudinaryConfig.js";
const router = express.Router();

router.route("/")
    .get(deliveryDriversController.getDeliveryDrivers)
    .post(upload.single("image"), deliveryDriversController.insertDeliveryDriver);

router.route("/:id")
    .get(deliveryDriversController.getDeliveryDriversById)
    .delete(deliveryDriversController.deleteDriver)
    .put(upload.single("image"), deliveryDriversController.updateDriver);

export default router;