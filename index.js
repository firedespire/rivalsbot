import dotenv from 'dotenv'
dotenv.config()

import { Client, GatewayIntentBits } from 'discord.js';

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
    ]
});

const channelId = "1236139502083506270";
const playerUID = 224752204;
const season = 4;
const mainEndpoint = "https://marvelrivalsapi.com/api/v1/player/"

const requestDataUpdate = async (uid) => {

    try {
        const response = await fetch(`${mainEndpoint}${uid}/update`, {
            method: "GET",
            headers: {
                "x-api-key": `${process.env.API_KEY}`,
                "Content-Type": "application/json",
            }
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`)
        }

        const data = await response.json();
        return data;

    } catch (err) {
        console.error("Error fetching data, ", err)
        return null;
    }
}

const rivalsDataFetch = async (uid) => {

    try {
        const response = await fetch(`${mainEndpoint}${uid}`, {
            method: "GET",
            headers: {
                "x-api-key": `${process.env.API_KEY}`,
                "Content-Type": "application/json",
            }
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`)
        }

        const data = await response.json();
        return data;

    } catch (err) {
        console.error("Error fetching data, ", err)
        return null;
    }
}

client.once("clientReady", async () => {
    console.log("Logged in!!")

    // const update = await requestDataUpdate(playerUID);

    const channel = await client.channels.fetch(channelId);
    const playerData = await rivalsDataFetch(playerUID)

    if (!channel) {
        console.error("Channel not found");
    }

    console.log("DATA: ", playerData);

    await channel.send(`${playerData.name} is currently ${playerData.player.rank.rank}`);
})



client.login(process.env.BOT_TOKEN);