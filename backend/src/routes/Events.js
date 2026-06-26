import express from "express";
import eventController from "../controller/EventController.js";

const router = express.Router();
router.route("/")
  .post(eventController.getEvents)

router.route("/insert")
  .post(eventController.insertEvent);

router.route("/:id")
  .delete(eventController.deleteEvent)
  .put(eventController.updateEvent);

export default router;
