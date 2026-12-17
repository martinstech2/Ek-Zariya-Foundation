import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
const mime = {'.woff':'font/woff', '.webp':'image/webp', '.html':'text/html', '.css':'text/css', '.js':'text/javascript', '.svg':'image/svg+xml'};
const headers = JSON.parse(await readFile('vercel.json','utf8')).headers[0].headers;
createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = pathname === '/' ? '/index.html' : extname(pathname) ? pathname : pathname + '.html';
  headers.forEach(({key, value}) => res.setHeader(key,value));
  try {
    const data = await readFile('dist' + file);
    res.setHeader('Content-Type',mime[extname(file)] || 'text/plain');
    res.end(data);
  } catch {
    res.writeHead(404, {'Content-Type':'text/html'});
    res.end(await readFile('dist/404.html'));
  }
}).listen(Number(process.env.PORT || 3784), '127.0.0.1');
