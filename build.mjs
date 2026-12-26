import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const title = (process.env.PAGE_TITLE || readFileSync('title.txt', 'utf8')).trim()
console.log('Page title: ' + title)
mkdirSync('dist', { recursive: true })
writeFileSync('dist/index.html', '<!doctype html><html><head><meta charset="utf-8"><title>Preview lab</title></head><body><h1>Preview lab</h1><form action="/.netlify/functions/search"><input name="q"><button>Search</button></form></body></html>')
