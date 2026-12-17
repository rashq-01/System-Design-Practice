
const { connectDB, client } = require("./config/database");

async function main() {
    try {
        const db = await connectDB();

        const users = await db.collection("users")
            .find({})
            .withReadPreference("secondary")
            .toArray();

        console.log("Reading from secondary nodes:");
        console.log(users);

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

main();
