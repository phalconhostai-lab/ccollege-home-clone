import scrape from 'website-scraper'
import PuppeteerPlugin from 'website-scraper-puppeteer'
import path from 'node:path'

const directory = path.resolve('mirror')

await scrape({
  urls: ['https://www.ccollege.net/'],
  directory,
  recursive: false,
  maxDepth: 1,
  filenameGenerator: 'bySiteStructure',
  plugins: [
    new PuppeteerPlugin({
      launchOptions: { headless: true },
      scrollToBottom: { timeout: 1000, viewportN: 2 },
    }),
  ],
})

console.log('Mirror completed at', directory)
