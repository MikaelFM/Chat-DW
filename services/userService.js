import { User } from "../models/userModel.js";

export const findByName = async (name) => {
    return User.findOne({name: name});
}

export const saveUser = async (name) => {
    const user = new User({ name });
    return user.save();
}