import RefreshToken from "../models/refreshToken.model.js";

export const saveRefreshToken = async (userId, token, session) => {
    const expiresAt = new Date();
    expiresAt.setDate(expiresAt.getDate() + 7); // 7 days expiration

    const options = session ? { session } : {};
    const refreshTokenDoc = await RefreshToken.create(
        [{
            userId,
            token,
            expiresAt
        }],
        options
    );

    return refreshTokenDoc[0];
};
