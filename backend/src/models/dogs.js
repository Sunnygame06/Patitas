/*
Campos:
    name
    species
    age
    owner
    photo
    status
*/

import {Schema, model} from "mongoose";

const dogSchema = new Schema({
    name: {
        type: String
    },
    species: {
        type: String
    },
    age: {
        type: Number
    },
    owner: {
        type: String
    },
    photo: {
        type: String
    },
    status: {
        type: String
    }
}, {
    timestamps: true,
    strict: false
})

export default model("Dogs", dogSchema)