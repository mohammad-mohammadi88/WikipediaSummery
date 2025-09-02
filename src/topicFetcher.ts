import { load } from "cheerio";

import constants from "./constants.js";

export default async (topic: string): Promise<string> => {
    const response = await fetch(constants.baseUrl + topic);
    const data = await response.text();
    const $ = load(data);
    return $(constants.getInfoSelector).text();
};
