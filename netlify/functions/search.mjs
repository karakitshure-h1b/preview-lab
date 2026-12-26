export default async (req) => {
  const q = req.method === 'POST' ? await req.text() : new URL(req.url).searchParams.get('q') || ''
  console.log('search: ' + q)
  return new Response('No results for your search.', { headers: { 'content-type': 'text/plain' } })
}
