const { nanoid } = require("nanoid");
const Url = require("../models/url.model");

const CODE_LENGTH = Number(process.env.CODE_LENGTH) || 5;

const generateUniqueShortCode = async () => {
    let shortCode;
    let exists = true;

    while (exists) {
        shortCode = nanoid(CODE_LENGTH);
        exists = await Url.exists({ shortCode });
    }

    return shortCode;
};

module.exports = generateUniqueShortCode;