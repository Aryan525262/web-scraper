import mongoose from 'mongoose'

const connectDB = async (uri) => {
  if (!uri) {
    throw new Error('MONGO_URI is required in environment variables')
  }

  mongoose.set('strictQuery', false)
  await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })

  console.log('MongoDB connected')
}

export default connectDB
