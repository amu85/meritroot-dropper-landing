module.exports = {
    apps: [
        {
            name: 'dropper-landing',
            script: 'npm',
            args: 'start',
            env: {
                PORT: 3010,
                NODE_ENV: 'production',
                MONGODB_URI: 'mongodb://ac-fc0ka0o-shard-00-00.7dovr12.mongodb.net:27017,ac-fc0ka0o-shard-00-01.7dovr12.mongodb.net:27017,ac-fc0ka0o-shard-00-02.7dovr12.mongodb.net:27017/meritroot_db?ssl=true&replicaSet=atlas-spibnd-shard-0&authSource=admin&retryWrites=true&w=majority'
            },
        },
    ],
};
