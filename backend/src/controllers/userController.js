import { registerUser,loginUser,saveRefreshToken,refreshUserToken,logoutUser,getAllUsers,deleteUser,getCurrentUser} from "../services/userService.js";
import generateTokens from "../utils/generateTokens.js";

const register = async(req,res)=>{
    try{
        const user = await registerUser(req.body);
    
    res.status(201).json({
        message:"User registered successfully",
        user:{
            name:user.name,
            email:user.email,
            _id:user._id
        }
    })
}catch(error){
    if(error.name==="ValidationError"){
        return res.status(400).json({
            message:error.message
        });
    }
    res.status(error.statusCode||500).json({
        message:error.message
    });
}
};

const login = async(req,res)=>{
    try{
        const {email,password}= req.body;

        const user = await loginUser(email,password);
        const{accessToken,refreshToken}=generateTokens(user._id);
        await saveRefreshToken(user._id,refreshToken);
        res.cookie("accessToken",accessToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:15*60*1000
        });
        res.cookie("refreshToken",refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        });
         res.status(200).json({
            message:"Login Successful.",
            user:{
                _id: user._id,
                name:user.name,
                email:user.email,
                role:user.role
            }
         });


    }catch(error){
        res.status(error.statusCode||500).json({
            message:error.message
        });
    }
};
const refresh = async(req,res)=>{
    try{
        const refreshToken = req.cookies.refreshToken;

        if (!refreshToken){
            return res.status(401).json({
                message:"Refresh Token not found"
            });
        }

        const tokens = await refreshUserToken(refreshToken);

        res.cookie("accessToken",tokens.accessToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:15*60*1000
        });

        res.cookie("refreshToken",tokens.refreshToken,{
            httpOnly:true,
            secure:process.env.NODE_ENV==="production",
            sameSite:"strict",
            maxAge:7*24*60*60*1000
        });

        res.status(200).json({
            message:"Tokens refreshed successfully"
        });
    }catch(error){
        res.status(error.statusCode||401).json({
            message:error.statusCode ? error.message:"Invalid or expired refresh token"
        });
    }
};

const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;

        if (refreshToken) {
            await logoutUser(refreshToken);
        }

        res.clearCookie("accessToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        res.clearCookie("refreshToken", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "strict"
        });

        return res.status(200).json({
            message: "Logged out successfully"
        });

    } catch (error) {
        return res.status(500).json({
            message: "Logout failed"
        });
    }
};

const getAll = async(req,res)=>{
    try{
        const users = await getAllUsers();

        return res.status(200).json({
            count: users.length,
            users
        });
    }catch(error){
        return res.status(error.statusCode || 500).json({
            message:error.message
        });
    }
};

const removeUser = async (req, res) => {
    try {
        const deletedUser = await deleteUser(
            req.params.id,
            req.user.userId
        );

        return res.status(200).json({
            message: "User deleted successfully",
            user: {
                _id: deletedUser._id,
                name: deletedUser.name,
                email: deletedUser.email
            }
        });

    } catch (error) {
        if (error.name === "CastError") {
            return res.status(400).json({
                message: "Invalid User ID"
            });
        }

        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};

const me = async (req, res) => {
    try {
        const user = await getCurrentUser(req.user.userId);
        return res.status(200).json({ user });
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message
        });
    }
};
export {register,login,refresh,logout,getAll,removeUser,me};