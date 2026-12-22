import jwt from "jsonwebtoken";

const generateTokens = (userId)=>{
    const accessToken = jwt.sign(
        {userId},
        process.env.ACCESS_TOKEN_SECRET,
        {expiresIn:process.env.ACCESS_TOKEN_EXPIRES_IN}
    );

    const refreshToken = jwt.sign(
        {userId},
        process.env.REFRESH_TOKEN_SECRET,
        {expiresIn:process.env.REFRESH_TOKEN_EXPIRES_IN}
    );

    return {accessToken,refreshToken};
};

export default generateTokens;
