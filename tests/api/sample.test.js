import { app, shutDown } from '../../app.js'
import { Connect, Close, Clear } from '#tests/helpers/db-handler.js'

import request from 'supertest'

describe('Testing Authentication Routes', () => {
  beforeAll(async () => await Connect())
  afterAll(async () => {
    await Close()
    shutDown()
  })
  afterEach(async () => await Clear())

  describe('Testing Sample Users', () => {
    it('Should success show user list', async () => {
      let res = await request(app).post('/v1/sample/users')

      const body = res.body
      expect(res.status).toBe(200)

      expect(body.status).toBe('success')
      expect(body.data).toBeInstanceOf(Object)
    })
  })
})
