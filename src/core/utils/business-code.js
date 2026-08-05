export const generateBusinessCode = (prefix = "BUS") => {
    const randomDigits = Math.floor(100000 + Math.random() * 900000);
    return `${prefix}-${randomDigits}`;
};
