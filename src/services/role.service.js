import Role from "../models/role.model.js";
import { DEFAULT_ROLES } from "../constants/defaultRoles.js";

export const createDefaultRoles = async (businessId, session) => {
    const roles = DEFAULT_ROLES.map(role => ({
        ...role,
        businessId
    }));

    const options = session ? { session } : {};
    return await Role.insertMany(roles, options);
};