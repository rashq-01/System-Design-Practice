const {getPlacement} = require('../metadata/placement');

const TOTAL_PARTITIONS = 3;

function getPartitionId(userId){
    let hash = 0;

    for(const char of userId){
        hash = (hash*31 + char.charCodeAt(0)) >>> 0;
    }

    const partitionNumber = hash % TOTAL_PARTITIONS;

    return `P${partitionNumber}`
}

function getPhysicalDatabase(userId){
    const partitionId = getPartitionId(userId);

    const databaseName = getPlacement(partitionId);

    if(!databaseName){
        throw new Error(`No database mapped for ${partitionId}`);
    }

    return {partitionId , databaseName}
}

module.exports = {getPartitionId , getPhysicalDatabase};