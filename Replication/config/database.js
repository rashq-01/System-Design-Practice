const {MongoClient} = require('mongodb');

const uri = "mongodb://localhost:27017,localhost:27018,localhost:27019/?replicaSet=rs-lab";

const client = new MongoClient(uri);

async function connectDB(){
    try{
        await client.connect();

        console.log('Connected to the MongoDB Replica Set');

        return client.db('replication_lab');
    }catch(error){
        console.error("MongoDB connection failed : ",error);

        throw error;
    }
}

module.exports = {connectDB , client};