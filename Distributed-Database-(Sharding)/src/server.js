require('dotenv').config();

const express = require('express');

const {connectDatabases} = require('./config/databases');

const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(express.json());

app.use('/users',userRoutes);

async function startServer(){
    try{
        await connectDatabases();

        app.listen(process.env.PORT || 3000 , ()=>{
            console.log('Server running');
        });
    }catch(err){
        console.error(err);
        process.exit(1);
    }
}

startServer();