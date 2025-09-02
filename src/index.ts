import express from "express";

import topicFetcher from "./topicFetcher.js";
import constants from "./constants.js";
import cache from "./cache.js";

const client = await cache();
const app = express();

app.get("/topic/:topic", async (req, res) => {
    const topic = req.params.topic;
    const topicKey = constants.CACHE_TOPIC_PREFIX + topic;

    const cachedTopic = await client.get(topicKey);
    if (cachedTopic) return res.status(200).send(cachedTopic);

    const summery = await topicFetcher(topic);
    await client.set(topicKey, summery, {
        expiration: {
            type: "EX",
            value: 60 * 30,
        },
    });

    const status = summery ? 200 : 404;
    const result = summery || `Topic "${topic}" is not found`;
    res.status(status).send(result);
});

app.listen(constants.port, () => {
    console.log(`WikipediaSummery is listening on port ${constants.port}`);
});
