import mongoose from 'mongoose'
import { MongoMemoryReplSet } from 'mongodb-memory-server'
const mongod = await MongoMemoryReplSet.create({ replSet: { count: 4 } })

const Connect = async () => {
  const uri = mongod.getUri()
  await mongoose.connect(uri)
}

const Close = async () => {
  await mongoose.connection.dropDatabase()
  await mongoose.connection.close()
  await mongod.stop()
}

const Clear = async () => {
  const collections = mongoose.connection.collections
  for (const key in collections) {
    const collection = collections[key]
    await collection.deleteMany()
  }
}

export { Connect, Close, Clear }
