const {getDatabase} = require('../config/databases');

const {getPartitionId , getPhysicalDatabase} = require('../router/shardRouter');

const {randomUUID} = require('crypto');

async function createUser(name,email){
    const userId = randomUUID();

    const {partitionId , databaseName} = getPhysicalDatabase(userId);

    const db = getDatabase(databaseName);

    const user = {
        userId,
        name,
        email,
        partitionId,
        createdAt : new Date()
    };

    await db.collection(partitionId).insertOne(user);

    console.log(`User ${userId} stored in ${databaseName}/${partitionId}`);

    return user;
}

async function getUser(userId){
    const {partitionId , databaseName} = getPhysicalDatabase(userId);

    const db = getDatabase(databaseName);

    const res = await db.collection(partitionId).findOne({userId});
    return res;
}

async function deleteUser(userId){
    const {partitionId , databaseName} = getPhysicalDatabase(userId);

    const db = getDatabase(databaseName);

    const res = await db.collection(partitionId).deleteOne({userId});

    return res.deletedCount;
}

module.exports = {createUser , getUser , deleteUser}