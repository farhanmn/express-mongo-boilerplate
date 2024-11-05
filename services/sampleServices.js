import Model from '#models/index.js'

class sampleServices {
  static async getAll() {
    try {
      const newModels = new Model.Sample({
        storeLocation: 'New York',
        couponUsed: true,
      })

      console.log(typeof newModels)
      const sample = await Model.Sample.find().limit(5)
      return sample
    } catch (error) {
      throw new Error('Error fetching sample: ' + error.message)
    }
  }

  static async getByPurchaseMethod(purchaseMethod) {
    try {
      const sample = await Model.Sample.find({ purchaseMethod }).limit(5)
      return sample
    } catch (error) {
      throw new Error('Error fetching sample: ' + error.message)
    }
  }

  static async getUsers() {
    try {
      const users = await Model.User.find()
      return users
    } catch (error) {
      throw new Error('Error fetching users: ' + error.message)
    }
  }

  static async createUser(data) {
    try {
      const user = await Model.User.create(data)
      return user
    } catch (error) {
      throw new Error('Error creating user: ' + error.message)
    }
  }
}

export default sampleServices
