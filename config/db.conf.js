import mongoose from 'mongoose'

const connectDB = (url) => {
  mongoose.set('strictQuery', true)

  if (process.env.NODE_ENV == 'development') {
    mongoose.set('debug', true)
  }

  mongoose
    .connect(url)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.log(err))
}

const closeDB = async () => {
  try {
    console.log('close db connection')
    await mongoose.disconnect()
  } catch (error) {
    console.error(error)
  }
}

export { connectDB, closeDB }
