import User from "../models/user.model.js";
import { hashPassword } from "../core/middleware/password.js";

export const createOwner = async (userData, session) => {
    const { confirmPassword, ...rest } = userData;

    const hashedPassword = await hashPassword(rest.password);

    const user = new User({
        ...rest,
        password: hashedPassword
    });

    // Set virtual so the pre-validate hook can compare
    if (confirmPassword !== undefined) {
        user.confirmPassword = confirmPassword;
    }

    const options = session ? { session } : {};
    await user.save(options);

    return user;
};