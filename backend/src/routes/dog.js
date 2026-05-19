import express from "express";
import dogsController from "../controllers/dogController.js";
import upload from "../utils/cloudinaryConfig.js"

const router = express.Router()

router.route("/")
    .get(dogsController.getAllDogs)
    .post(upload.single("photo"), dogsController.insertDogs)

router.route("/specie")
    .post(dogsController.getDogsBySpecie)

router.route("/year")
    .get(dogsController.getDogsByYear)

router.route("/countDogs")
    .get(dogsController.countDogs)

router.route("/:id")
    .put(upload.single("photo"), dogsController.updateDogs)
    .delete(dogsController.deleteDogs)
    .get(dogsController.getDogsById)

export default router;