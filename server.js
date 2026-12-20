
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
 /\_/\          -1 LEVY
( ^.^ )
 /|   |\
  /   \

 MITTENS DANCE
`,
String.raw`
 /\_/\          -1 LEVY
( ^.^ )
 \|   |/
  /   \

 MITTENS DANCE
`,
String.raw`
 /\_/\          -1 LEVY
( ^.^ )
 /|   |\
  /   \

 MITTENS DANCE
`,
String.raw`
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
  if (req.url.split("?")[0].toLowerCase() !== "/mittens") {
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
    i = (i + 1) % frames.length;
  }, 2500);

  res.on("close", () => clearInterval(timer));
});

server.listen(process.env.PORT || 3000);


