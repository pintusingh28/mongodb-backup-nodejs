import { MongoClient, MongoClientOptions } from "mongodb"

const uri = process.env.MONGODB_URI as string
const dbName = process.env.MONGODB_DB as string
const options: MongoClientOptions = {}

let client: MongoClient
let clientPromise: Promise<MongoClient>

if (!process.env.MONGODB_URI) {
    throw new Error("Please add your MongoDB URI to .env.local")
}

declare global {
    var _mongoClientPromise: Promise<MongoClient> | undefined
}

if (process.env.NODE_ENV === "development") {
    // In dev mode, reuse the client across hot reloads
    if (!global._mongoClientPromise) {
        client = new MongoClient(uri, options)
        global._mongoClientPromise = client.connect()
    }
    clientPromise = global._mongoClientPromise
} else {
    // In prod, always create a new client
    client = new MongoClient(uri, options)
    clientPromise = client.connect()
}

export async function getDatabaseClient() {
    const client = await clientPromise
    return client.db(dbName)
}
