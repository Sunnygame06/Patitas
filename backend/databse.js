import mongoose from "mongoose";

mongoose.connect("mongodb://localhost:27017/Patitas")

const connection = mongoose.connection;

connection.once("open", ()=>{
    console.log("DB esta conectada")
})

connection.on("disconnected", () => {
    console.log("disconnected")
})

connection.on("error", (error) => {
    console.log("Error found" +error)
})