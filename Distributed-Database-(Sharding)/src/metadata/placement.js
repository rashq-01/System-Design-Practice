

const placement = {
    P0 : 'DB_A',
    P1 : 'DB_A',
    P2 : 'DB_B'
}

function getPlacement(partitionId){
    return placement[partitionId];
}

function updatePlacement(partitionId , databaseName){
    placement[partitionId] = databaseName;
}

function getAllPlacements(){
    return [...placement];
}


module.exports = {getPlacement , updatePlacement , getAllPlacements};