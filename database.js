require('dotenv').config();

const { MongoClient } = require('mongodb');

const {
    MONGO_USERNAME,
    MONGO_PASSWORD,
    MONGO_HOSTS,
    MONGO_REPLICA_SET
} = process.env;

if (!MONGO_USERNAME || !MONGO_PASSWORD || !MONGO_HOSTS || !MONGO_REPLICA_SET) {
    throw new Error('Missing MongoDB environment variables');
}

const hosts = MONGO_HOSTS.split(',');

const url =
    `mongodb://${encodeURIComponent(MONGO_USERNAME)}:${encodeURIComponent(MONGO_PASSWORD)}@${hosts.join(',')}/` +
    `?tls=true&replicaSet=${MONGO_REPLICA_SET}&authSource=admin&retryWrites=true&w=majority`;

const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();

        console.log('MongoDB connected successfully!');

        const db = client.db('HelloDB');

        const collection = db.collection('documents');

        const result = await collection.insertOne({
            name: 'Usha',
            message: 'Secure MongoDB connection!'
        });

        console.log('Inserted document:', result.insertedId);

    } catch (error) {
        console.error('MongoDB connection error:', error.message);
    } finally {
        await client.close();
    }
}

main();
