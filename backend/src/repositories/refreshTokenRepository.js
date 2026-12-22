
import RefreshToken from "../models/refreshToken.js";

const createRefreshToken = async (tokenData) => {
    return await RefreshToken.create(tokenData);
};

const findRefreshToken = async (tokenHash) => {
    return await RefreshToken.findOne({ tokenHash });
};

const deleteRefreshToken = async (tokenHash) => {
    return await RefreshToken.deleteOne({ tokenHash });
};

const deleteUserRefreshTokens = async (userId) => {
    return await RefreshToken.deleteMany({ user: userId });
};


export {
    createRefreshToken,
    findRefreshToken,
    deleteRefreshToken,
    deleteUserRefreshTokens,
    };
