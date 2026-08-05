import Permission from "../models/permission.model.js";
import { DEFAULT_PERMISSIONS } from "../constants/defaultPermissions.js";

export const sendPermissions = async (session) => {
    const existingPermissions = await Permission.countDocuments();
    if (existingPermissions > 0) {
        return;
    }
    const options = session ? { session } : {};
    await Permission.insertMany(
        DEFAULT_PERMISSIONS,
        options
    );
};