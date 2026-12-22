import { findUserByEmail,createUser, findUserByEmailWithPassword,findUserById,findAllUsers,deleteUserById,countAdmins } from "../repositories/userRepository.js";
import { deleteTodosByUser } from "../repositories/todoRepository.js";
import bcrypt from "bcryptjs";
import hashToken from "../utils/hashToken.js";
import generateTokens from "../utils/generateTokens.js";
import { createRefreshToken,findRefreshToken,deleteRefreshToken,deleteUserRefreshTokens} from "../repositories/refreshTokenRepository.js";
import jwt from "jsonwebtoken";


const registerUser = async(userData)=>{
    const existingUser = await findUserByEmail(userData.email);

    if(existingUser){

        const error= new Error("User already exists");
        error.statusCode=409;
        throw error;
    }
    if (userData.password.length < 6) {
    const error = new Error("Password must be at least 6 characters long.");
    error.statusCode = 400;
    throw error;
}

    const hashedPassword = await bcrypt.hash(userData.password,10);

    const newUser = await createUser({
        name:userData.name,
        email:userData.email,
        password:hashedPassword
    });
    return newUser;
};

const loginUser = async(email,password)=>{
    const user = await findUserByEmailWithPassword(email);

    if(!user){
        const error = new Error("Invalid Email or Password");
        error.statusCode = 401;
        throw error;
    }

    const isPasswordCorrect=await bcrypt.compare(
        password,
        user.password
    );

    if(!isPasswordCorrect){
        const error = new Error("Invalid Email or Password");
        error.statusCode=401;
        throw error;
    }
    return user;
};

const saveRefreshToken= async(userId,refreshToken)=>{
    const tokenHash=hashToken(refreshToken);

    const expiresAt = new Date(
        Date.now()+7*24*60*60*1000
    );

    await createRefreshToken({
        user:userId,
        tokenHash,
        expiresAt
    });
};

const refreshUserToken = async(refreshToken)=>{
    const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_TOKEN_SECRET
    );
    const tokenHash = hashToken(refreshToken);
    const storedToken = await findRefreshToken(tokenHash);
    if (!storedToken) {
        const error = new Error("Invalid refresh token");
        error.statusCode = 401;
        throw error;
    }

    
    const { accessToken, refreshToken: newRefreshToken } =
        generateTokens(decoded.userId);

    
    await deleteRefreshToken(tokenHash);


    await saveRefreshToken(decoded.userId, newRefreshToken);

    return {
        accessToken,
        refreshToken: newRefreshToken
    };
};


const logoutUser=async(refreshToken)=>{
    const tokenHash=hashToken(refreshToken);

    await deleteRefreshToken(tokenHash);
};

const getAllUsers = async()=>{
    return await findAllUsers();
};

const deleteUser = async (userId, requestingAdminId) => {
    const user = await findUserById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    if (String(user._id) === String(requestingAdminId)) {
        const error = new Error("You cannot delete your own account");
        error.statusCode = 400;
        throw error;
    }
    if (user.role === "admin") {
        const adminCount = await countAdmins();

        if (adminCount <= 1) {
        const error = new Error("Cannot delete the last admin account");
        error.statusCode = 400;
        throw error;
    }
}

    await deleteTodosByUser(userId);
    await deleteUserRefreshTokens(userId);

    const deletedUser = await deleteUserById(userId);

    return deletedUser;
};

const getCurrentUser = async (userId) => {
    const user = await findUserById(userId);

    if (!user) {
        const error = new Error("User not found");
        error.statusCode = 404;
        throw error;
    }

    return {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
    };
};
export {registerUser,loginUser,saveRefreshToken,refreshUserToken,logoutUser,getAllUsers,deleteUser,getCurrentUser};