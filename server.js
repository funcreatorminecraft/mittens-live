
const http = require("http");

const frames = [
`
 /\_/\\\\
( o.o )
 > ^ <

 MITTENS
`,
`
 /\_/\\\\
( >.< )
 > ^ <

 MITTENS 😈
`,
`
01001000 01000001
01000011 01001011

 /\_/\\\\
( >:3 )
 > ^ <

====================
     CHECKMATE
====================
`
];

const server = http.createServer((req, res) => {
  if (req.url.toLowerCase() !== "/mittens") {
    res.writeHead(404);
    return res.end("Mittens not found!");
  }

  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8",
    "Cache-Control": "no-cache"
  });

  let i = 0;
  const timer = setInterval(() => {
    res.write("\x1b[2J\x1b[H" + frames[i]);
    i++;

    if (i >= frames.length) i = 0;
  }, 1000);

  res.on("close", () => clearInterval(timer));
});

server.listen(process.env.PORT || 3000);
