const http = require('http');


http.createServer((req, resp) => {
    resp.write("hello this hari parasd");
    resp.end();

}).listen(1145);