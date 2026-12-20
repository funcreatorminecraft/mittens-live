
const http = require("http");

const frames = [
String.raw`
 /\_/\
( o.o )
 > ^ <

 MITTENS
`,
String.raw`
 /\_/\
( >:3 )
 > ^ <

 MITTENS
`,
String.raw`
 /\_/\
( >:3 )
 > ^ <

  ██████╗██╗  ██╗███████╗ ██████╗██╗  ██╗
 ██╔════╝██║  ██║██╔════╝██╔════╝██║ ██╔╝
 ██║     ███████║█████╗  ██║     █████╔╝
 ██║     ██╔══██║██╔══╝  ██║     ██╔═██╗
 ╚██████╗██║  ██║███████╗╚██████╗██║  ██╗
  ╚═════╝╚═╝  ╚═╝╚══════╝ ╚═════╝╚═╝  ╚═╝

             CHECKMATE
`
];

const server = http.createServer((req, res) => {
  if (req.url.toLowerCase() !== "/mittens") {
    res.writeHead(404);
    return res.end("Mittens not found!");
  }

  res.writeHead(200, {
    "Content-Type": "text/plain; charset=utf-8"
  });

  let i = 0;

  const timer = setInterval(() => {
    res.write("\x1b[2J\x1b[H" + frames[i]);
    if (i < frames.length - 1) i++;
  }, 2500);

  res.on("close", () => clearInterval(timer));
});

server.listen(process.env.PORT || 3000);


