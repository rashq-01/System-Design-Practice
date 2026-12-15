const {
    getPartitionId,
    getPhysicalDatabase
} = require("./src/router/shardRouter");

const users = [
    "user_101",
    "user_102",
    "user_103",
    "user_104",
    "user_105"
];

for (const userId of users) {
    console.log({
        userId,
        ...getPhysicalDatabase(userId)
    });
}