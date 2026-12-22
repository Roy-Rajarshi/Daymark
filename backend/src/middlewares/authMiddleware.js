
import jwt from "jsonwebtoken";
import { findUserById } from "../repositories/userRepository.js";

const protect = async (req, res, next) => {
    try {
        const accessToken = req.cookies.accessToken;

        if (!accessToken) {
            return res.status(401).json({
                message: "Not authorized. Please log in."
            });
        }

        const decoded = jwt.verify(
            accessToken,
            process.env.ACCESS_TOKEN_SECRET
        );

        const user = await findUserById(decoded.userId);

        if (!user) {
            return res.status(401).json({
                message: "User not found. Please log in again."
            });
        }

        req.user = {
            userId: user._id,
            role: user.role
        };

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired access token."
        });
    }
};

export default protect;
