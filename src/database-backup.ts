import path from "path"
import { getDatabaseClient } from "./database/mongodb-client"
import fs from "fs"
import { Db } from "mongodb"

async function _backupCollection(databaseClient: Db, collectionName: string, filePath: string) {
    // 1. Get a cursor (this enables streaming/batch processing)
    const cursor = databaseClient.collection(collectionName).find()

    let count = 0
    let isFirstDocument = true

    try {
        console.log(`Starting backup for collection '${collectionName}'...`)

        // 2. Start the JSON array: write '[' to a new file (mode 'w' creates/overwrites)
        // Note: The driver will handle internal batching (often 101 documents) but we iterate one-by-one for file writing.
        fs.writeFileSync(filePath, "[\n", "utf-8")

        // 3. Iterate through the cursor document by document
        while (await cursor.hasNext()) {
            const doc = await cursor.next()

            if (doc) {
                // Prepend a comma for every document after the first one
                const prefix = isFirstDocument ? "\t" : ",\n\t"
                isFirstDocument = false

                // Convert the document to a JSON string. We use JSON.stringify without indentation here to keep the array elements
                // concise, but ensure the array structure is readable.
                const docJson = JSON.stringify(doc)

                // 4. Append the prefixed JSON string to the file
                // We use flag: 'a' to append to the existing file.
                fs.writeFileSync(filePath, prefix + docJson, { flag: "a", encoding: "utf-8" })
                count++
            }
        }

        // 5. Close the JSON array: write ']'
        fs.writeFileSync(filePath, "\n]", { flag: "a", encoding: "utf-8" })

        console.log(`> Successfully backed up '${collectionName}' (Total documents: ${count}) to ${filePath}`)
    } catch (error) {
        console.error(`> Error processing collection ${collectionName}:`, error)
    } finally {
        // CRITICAL: Always close the cursor in the finally block to release resources
        if (cursor) {
            await cursor.close()
        }
    }
}

export async function backupDatabase() {
    const databaseClient = await getDatabaseClient()
    const collectionsCursor = databaseClient.listCollections()
    const databaseName = databaseClient.databaseName

    console.log("Database backup process started.")
    const backupDir = path.join("./backups", databaseName)
    try {
        if (!fs.existsSync(backupDir)) {
            fs.mkdirSync(backupDir, { recursive: true })
        }
    } catch (error) {
        console.error(`Error creating backup directory:`, error)
        return // Stop if the directory cannot be created
    }

    try {
        while (await collectionsCursor.hasNext()) {
            const collection = await collectionsCursor.next()
            const collectionName = collection?.name ?? ""
            const filePath = path.join(backupDir, `${collectionName}.json`)

            await _backupCollection(databaseClient, collectionName, filePath)
        }
    } catch (error) {
        console.error(`> Error processing database ${databaseName}:`, error)
    } finally {
        // CRITICAL: Always close the cursor in the finally block to release resources
        if (collectionsCursor) {
            await collectionsCursor.close()
        }
    }

    console.log("Database backup process completed.")
}
