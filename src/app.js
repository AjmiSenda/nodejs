const express = require('express')
const { greet } = require('./greet')

const app = express()

const escapeHtml = (text) =>
  text.replace(/[&<>"']/g, (c) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]))

app.get('/', (req, res) => {
  res.send(greet())
})

app.get('/hello/:name', (req, res) => {
  res.type('text/plain').send(escapeHtml(greet(req.params.name)))
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok' })
})

module.exports = app
