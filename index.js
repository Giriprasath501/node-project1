const http = require('http');
const fs = require('fs');
const path = require('path');

const port = 8080;

const server = http.createServer((req, res) => {
    let filePath = './404.html'; 

    switch (req.url) {
        case '/':
            filePath = './index.html';
            break;
        case '/about':
            filePath = './about.html';
            break;
        case '/contact-me':
            filePath = './contact-me.html';
            break;
        default:
            res.statusCode = 404;
            
    }

   
    fs.readFile(path.join(__dirname, filePath), (err, content) => {
        if (err) {
            
            res.writeHead(500);
            res.end(`Sorry, there was a problem loading the page: ${err.code}`);
            return;
        }

        
        res.writeHead(res.statusCode === 404 ? 404 : 200, { 'Content-Type': 'text/html' });
        res.end(content, 'utf-8');
    });
});

server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
