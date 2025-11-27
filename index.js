const http = require("http");
const { read_file, write_file } = require("./fs/fayl");
const bcrypt = require("bcryptjs");
const { v4 } = require("uuid");




const options = {"content-type": "application/json", "access-control-allow-origin": "*"}
const app = http.createServer((req, res) => {
  if (req.method === "POST" && req.url === "/register") {
    req.on("data", async (chunk) => {
      const data = JSON.parse(chunk);
      const { username, email,password } = data;

      if (!username || !email || !password) {
        res.writeHead(400,options)
        return res.end(JSON.stringify({
          message:"user,email,password are required"
        }))
      }

      const user = read_file("hodimlar.json");
      const foundedUser = user.find((item) => item.email === email);

      if (foundedUser) {
        res.writeHead(400, options);
        return res.end(
          JSON.stringify({
            message: "User already  exist",
          })
        );
      }
      const hash = await bcrypt.hash(password,12)

      user.push({
        id:v4(),
        username,
        email,
        password:hash
      })

    write_file("hodimlar.json",user)

    res.writeHead(201,options)
    res.end(JSON.stringify({ message:'Registered'}))
     
    });
  }
});

app.listen(3000, () => {
  console.log("server is runing");
});
