const request = require('supertest')
const app = require('../../src/app')

describe('Protection XSS - tests d\'intégration', () => {
  test('GET /hello/:name échappe les caractères HTML', async () => {
    const res = await request(app).get('/hello/' + encodeURIComponent('<script>"x"&\'y\'</script>'))
    expect(res.statusCode).toBe(200)
    expect(res.text).not.toContain('<script>')
    expect(res.text).toContain('&lt;script&gt;')
  })
})
