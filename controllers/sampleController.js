import { StatusCodes as SC } from 'http-status-codes'

import response from '#helper/response.js'
import { errorFormat } from '#helper/format.js'

import sampleServices from '#services/sampleServices.js'

const getAll = async (req, res) => {
  try {
    const getAll = await sampleServices.getAll()
    return res.status(SC.OK).json(response.show(getAll))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      response.error({
        message,
      })
    )
  }
}

const getByPurchaseMethod = async (req, res) => {
  try {
    const getByPurchaseMethod = await sampleServices.getByPurchaseMethod(
      req.params.purchaseMethod
    )
    return res.status(SC.OK).json(response.show(getByPurchaseMethod))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      response.error({
        message,
      })
    )
  }
}

const getUsers = async (req, res) => {
  try {
    const getAll = await sampleServices.getUsers()
    return res.status(SC.OK).json(response.show(getAll))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      response.error({
        message,
      })
    )
  }
}

const createUser = async (req, res) => {
  try {
    const createUser = await sampleServices.createUser(req.body)
    return res.status(SC.CREATED).json(response.created(createUser))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      response.error({
        message,
      })
    )
  }
}

export default { getAll, getByPurchaseMethod, getUsers, createUser }
