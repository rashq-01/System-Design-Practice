const {MongoClient} = require("mongodb")

let client;
const databases = {};

async function connectDatabases(){
    client = new MongoClient(process.env.MONGO_URI);

    await client.connect();

    databases.DB_A = client.db("physical_db_a");
    databases.DB_B = client.db("physical_db_b");
    
    console.log("Connected to DB A");
    console.log("Connected to DB B");
}

function getDatabase(name){
    const db = databases[name];

    if(!db){
        throw new Error(`Database ${name} not found!`);
    }

    return db;
}

function addDatabase(name){
    if(databases[name]){
        throw new Error(`Database already exists.`);
    }

    databases[name] = client.db(`physical_${name.toLowerCase()}`);

    console.log(`Added ${name}`);
}


module.exports = {connectDatabases , getDatabase , addDatabase};