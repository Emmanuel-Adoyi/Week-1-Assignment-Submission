const http = require('http');
const PORT = 7000;

const server = http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' });

    const myName = "Ayegba Emmanuel Adoyi"; 
    const currentTime = new Date().toLocaleString();

    const htmlOutput = `
        <!DOCTYPE html>
        <html>
        <head>
            <title>Week 1 Assignment</title>
            <style>
                body { font-family: 'Segoe UI', sans-serif; background-color: #22b18dff; text-align: center; padding-top: 100px; }
                .container { background: blue; padding: 40px; border-radius: 12px; display: inline-block; box-shadow: 0 10px 20px rgba(0,0,0,0.1); }
                h1 { color: #3f5d7cff; }
                h4 {color: rgba(141, 7, 7, 0.87)}
                .name { color: #dbd034ff; font-weight: bold; font-size: 1.5rem; }
                .time { color: #1e643bff; margin-top: 25px; }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>Server is Running Successfully!</h1>
                <p>Built by: <span class="name">${"Ayegba Emmanuel Adoyi"}</span></p>
                <p class="time">Time Rendered to Server: ${currentTime}</p>
                <p><em>Requirement check: HTML response sent to all requests.</em></p>
                <p><h4>First Assignment Completed <b>Successfully !!!<b></h4></p>
            </div>
        </body>
        </html>
    `;

        res.end(htmlOutput);
});

server.listen(PORT, () => {
    console.log('====================================');
    console.log(`Server is listening on port ${PORT}`);
    console.log(`Open: http://localhost:${PORT}`);
    console.log('====================================');
});