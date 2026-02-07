const request = require('supertest')
const app = require('../auth')

describe('JWT Authentication & Authorisation Test', () => {

  let token

  test('Login should return token', async () => {
    const res = await request(app)
      .post('/login')
      .send({ username: 'lala31' })

    token = res.body.token

    expect(res.statusCode).toBe(200)
    expect(token).toBeDefined()
  })

  test('Access protected route with token', async () => {
    const res = await request(app)
      .get('/profile')
      .set('Authorization', `Bearer ${token}`)

    expect(res.statusCode).toBe(200)
  })

  test('Access protected route without token', async () => {
    const res = await request(app)
      .get('/profile')

    expect(res.statusCode).toBe(401)
  })

  test('Access protected route with invalid token', async () => {
    const res = await request(app)
      .get('/profile')
      .set('Authorization', 'Bearer invalidtoken')

    expect(res.statusCode).toBe(403)
  })

})