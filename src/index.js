import { Hono } from 'hono'
import { notif } from './services/digi.js'

const app = new Hono()

app.all('/:year?/:month?/:day?', async (c) => {
  try {
    const data = c.req.method === 'POST' ? await c.req.json() : c.req.query()
    await notif(data)
    return c.json({ status: 'OK' })
  } catch (err) {
    return c.json({ error: err.message }, 500)
  }
})

export default {
  fetch: app.fetch
}
