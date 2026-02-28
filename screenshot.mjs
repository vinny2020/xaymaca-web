import puppeteer from 'puppeteer'

const browser = await puppeteer.launch({ headless: true })
const page = await browser.newPage()

// Landing page - full height
await page.setViewport({ width: 1440, height: 900 })
await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' })
await page.waitForFunction(() => document.readyState === 'complete')
await new Promise(r => setTimeout(r, 2000))
await page.screenshot({ path: '/tmp/ss-final-landing.png', fullPage: true })
console.log('Landing page screenshot saved')

// Dashboard
await page.setViewport({ width: 1440, height: 900 })
await page.goto('http://localhost:3000/dashboard', { waitUntil: 'networkidle0' })
await page.waitForFunction(() => document.readyState === 'complete')
await new Promise(r => setTimeout(r, 2000))
await page.screenshot({ path: '/tmp/ss-final-dash.png', fullPage: true })
console.log('Dashboard screenshot saved')

await browser.close()
