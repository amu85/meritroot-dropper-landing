const mongoose = require('mongoose');

const uri = "mongodb://ac-fc0ka0o-shard-00-00.7dovr12.mongodb.net:27017,ac-fc0ka0o-shard-00-01.7dovr12.mongodb.net:27017,ac-fc0ka0o-shard-00-02.7dovr12.mongodb.net:27017/meritroot_db?ssl=true&replicaSet=atlas-spibnd-shard-0&authSource=admin&retryWrites=true&w=majority";

console.log("Testing connection with:");
console.log("User: meritroot1");
console.log("Pass: Rootmerit@8585");
console.log("URI: " + uri);

mongoose.connect(uri, {
    user: 'meritroot1',
    pass: 'Rootmerit@8585',
    family: 4 // Just in case
})
    .then(() => {
        console.log("SUCCESS: Connected to MongoDB!");
        process.exit(0);
    })
    .catch(err => {
        console.error("FAILURE: Could not connect.");
        console.error(err);
        process.exit(1);
    });
