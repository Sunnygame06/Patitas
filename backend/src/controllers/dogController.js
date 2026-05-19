import dogsModel from "../models/dogs.js";
import { v2 as cloudinary} from "cloudinary";

const dogsController = {};

dogsController.getAllDogs = async (req, res) => {
    try{
        const dogs = await dogsModel.find()
        return res.status(200).json(dogs)
    } catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.getDogsById = async (req, res) => {
    try{

        const dog = await dogsModel.findById(req.params.id)

        if(!dog){
            return res.status(404).json({message: "Dog not found"})
        }

        return res.status(200).json(dog)

    }catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.insertDogs = async (req, res) =>{
    try{
        const {name, species, age, owner, photo, status} = req.body;

        const newDog = new dogsModel({
            name, 
            species, 
            age, 
            owner, 
            photo: req.file.path,
            public_id: req.file.filename,
            status});
        
        await newDog.save();

        res.json({message: "Dog saved"})
    }catch (error) {
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.deleteDogs = async (req, res) =>{
    try {
        const dogFound = await dogsModel.findById(req.params.id)

        await cloudinary.uploader.destroy(dogFound.public_id)

        await dogsModel.findByIdAndDelete(req.params.id)

        return res.status(200).json({message: "Dog deleted"})
    } catch (error) {
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.updateDogs = async (req, res) =>{
    try{
        const {name, species, age, owner, status} = req.body;

        const dogFound = await dogsModel.findById(req.params.id)

        const updatedData = {
            name, species, age, owner, status
        }

        if(req.file){
            await cloudinary.uploader.destroy(dogFound.public_id)

            updatedData.photo = req.file.path
            updatedData.public_id = req.file.filename
        }

        await dogsModel.findByIdAndUpdate(
            req.params.id,
            updatedData,
            {new: true}
        )

        return res.status(200).json({message: "Dog updated"})
    }catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.getDogsBySpecie = async (req, res) => {
    try{
        const {specie} = req.body;

        const dogs = await dogsModel.find({
            species: specie
        })

        if(!dogs){
            return res.status(404).json({message: "Not dogs with this price range"})
        }

        return res.status(200).json({dogs})
    }catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.getDogsByYear = async (req, res) => {
    try{
        const dogs = await dogsModel.find({age: {$gt: 1}});

        if(!dogs){
            return res.status(404).json({message: "There are not dogs with that year"})
        }

        return res.status(200).json(dogs)
    }catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

dogsController.countDogs = async (req, res) => {
    try{
        const count = await dogsModel.countDocuments();

        return res.status(200).json({count})
    }catch (error){
        console.log("error" +error)
        return res.status(500).json({message: "Internal Server Error"})
    }
};

export default dogsController;