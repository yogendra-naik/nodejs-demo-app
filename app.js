
const http = require('http');
const fs = require('fs');
const path = require('path');

const hostname = '0.0.0.0';
const port = 3000;

const server = http.createServer((req, res) => {

    let filePath = req.url === '/'
        ? 'index.html'
        : req.url.substring(1);

    const fullPath = path.join(__dirname, 'public', filePath);

    const ext = path.extname(fullPath);

    const contentTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript'
    };

    fs.readFile(fullPath, (err, content) => {
        if (err) {
            res.writeHead(404);
            res.end('404 - Page Not Found');
            return;
        }

        res.writeHead(200, {
            'Content-Type': contentTypes[ext] || 'text/plain'
        });

        res.end(content);
    });
});

server.listen(port, hostname, () => {
    console.log(`Server running on port ${port}`);
});
