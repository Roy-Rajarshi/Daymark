import User from "../models/user.js";

const findUserByEmail = async (email) => {
    return await User.findOne({ email });
};

const createUser = async (userData) => {
    return await User.create(userData);
};
const findUserByEmailWithPassword = async (email) => {
    return await User.findOne({ email }).select("+password");
};
const findUserById = async(userId)=>{
    return await User.findById(userId);
};
const findAllUsers = async ()=>{
    return await User.find().select("-password");
};
const deleteUserById = async (userId) => {
    return await User.findByIdAndDelete(userId);
};
const countAdmins = async () => {
    return await User.countDocuments({ role: "admin" });
};

export { findUserByEmail, createUser, findUserByEmailWithPassword ,findUserById,findAllUsers,deleteUserById,countAdmins};
