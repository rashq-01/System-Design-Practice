1. Created a DB Path (directory)
        mongodb-replication/
        ├── primary/
        ├── secondary1/
        └── secondary2/

2. Run the first MongoDB instance
    ``` mongod --dbpath ~/mongodb-replication/primary -- port 27017```


3. Connecting to the MongoDB server
    a. ``` mongosh "mongodb://127.0.0.1:27017"```
    b. ```db.adminCommand({ping:1})```
    c. ```db.serverStatus()```

4. In MongoDB Shell
    a. ```use admin```
    b. ```db.shutdownServer()```
    c. ```exit```


5. Enable replica-set function provided by MongoDB
    ``` mongod --dbpath ~/mongodb-replication/primary -- port 27017 --replSet nexusChatReplication```

6. Again connect to the MongoDB server
    a. ``` mongosh "mongodb://127.0.0.1:27017"```

7. Initiate the replication 
    a. ``` rs.initiate()```
        i.   Create the initial replica-set configuration.
        ii.  Assign an identity to the replica set.
        iii. Register the current MongoDB instance as its first member.
        iv.  Begin the election process.
        v.   Elect a primary if election requirements are satisfied.
    
    b. ```rs.status()```
        Attention to 
            - stateStr
            - myState
            - isWritablePrimary
            - setName

8. Start the second instance
    ```mongod --dbpath ~/mongodb-replication/secondary1 --port 27018 --replSet nexusChatReplication```

9. Add the secondary1 to the replca Set
    --- Now in the primary mongosh Shell...
        a. ``` rs.add("localhost:27018")

Now we can add more replica to the application using this techniques. And the most useful things is that mongodb elects the primary database if the main primary database fails or gets shutdown