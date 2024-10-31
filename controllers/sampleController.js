// import moment from 'moment'
import { StatusCodes as SC } from 'http-status-codes'

// import { hash } from '#helper/crypto.js'
// import { create_token, verify } from '#helper/user.js'
import defaultResponse from '#helper/response.js'
// import { errorValue, validateParams } from '#helper/validate.js'
import { errorFormat } from '#helper/format.js'

import sampleServices from '#services/sampleServices.js'

const getAll = async (req, res) => {
  try {
    const getAll = await sampleServices.getAll()
    return res.status(SC.OK).json(defaultResponse.renderData(getAll))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      defaultResponse.renderError({
        message,
      })
    )
  }
}

const getUsers = async (req, res) => {
  try {
    const getAll = await sampleServices.getUsers()
    return res.status(SC.OK).json(defaultResponse.renderData(getAll))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      defaultResponse.renderError({
        message,
      })
    )
  }
}

const createUser = async (req, res) => {
  try {
    const createUser = await sampleServices.createUser(req.body)
    return res.status(SC.OK).json(defaultResponse.renderCreatedData(createUser))
  } catch (e) {
    console.log(e)
    const { stCode, message } = errorFormat(e)
    return res.status(stCode).json(
      defaultResponse.renderError({
        message,
      })
    )
  }
}

export default { getAll, getUsers, createUser }
