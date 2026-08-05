import Business from "../models/business.model.js";

export const createBusiness = async (businessData, session) => {
    const options = session ? { session } : {};
    const business = await Business.create(
        [businessData],
        options
    );
    return business[0];
};
