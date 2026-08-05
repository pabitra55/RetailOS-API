import bcrypt from "bcrypt";

const SALT_ROUND = 10;
export const hashPassword = async (password) => {
    return await bcrypt.hash(password, SALT_ROUND);
}

export const comparePassword = async (password, hash) => {
    return await bcrypt.compare(password, hash);
}
