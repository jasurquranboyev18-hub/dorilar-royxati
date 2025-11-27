const { log } = require("console")
const http = require("http")
const uuid = require("uuid")
const {readFil,WriteFil} = require("./fs/fayl.js")


const options = {"content-type":"application/json", "access-control-allow-origin":"*"}

const win = http.createServer((req, res)=>{
      const requestId = req.url.split("/")[req.url.split("/").length - 1];

    //product
   
    // Get
      if (req.method === "GET" && req.url === "/get_dorilar") {
    try {
      const file_data = readFil("dorilar.json");
      res.writeHead(200, options);
      res.end(JSON.stringify(file_data));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          messagage: error.message,
        })
      );
    }
  }

  // GEtone


  if (req.method === "GET" && req.url === `/one_dori/${requestId}`) {
    try {
      const file_data = readFil("dorilar.json");

      const finded = file_data.find((item) => item.id === requestId);
      if (!finded) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            message: "Toplmadi",
          })
        );
      }

      res.writeHead(200, options);
      res.end(JSON.stringify(finded));
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          messagage: error.message,
        })
      );
    }
  }
// post
 
  if (req.method === "POST" && req.url === "/add_dori") {
    try {
      req.on("data", (chunk) => {
        const data = JSON.parse(chunk);
        const { name, price,tasr } = data;
        if (!name || !price || !tasr) {
            res.writeHead(400, options);
        res.end(
          JSON.stringify({
            message: "name,price, tasr kiriting",
          })
        );

        }

        const file_data = readFil("dorilar.json");

        file_data.push({
          id: uuid.v4(),
          name,
          price,
          tasr,
        });

        WriteFil("dorilar.json",file_data);

        res.writeHead(200, options);
        res.end(
          JSON.stringify({
            message: "added",
          })
        );
      });
    } catch (error) {
      res.writeHead(500, options);
      res.end(
        JSON.stringify({
          message: error.message,
        })
      );
    }
  }


  // Put 

  
  if (req.method === "PUT" && req.url === `/put_dori/${requestId}`) {
    req.on("data", (chunk) => {
      const data = JSON.parse(chunk);
      const { item, price, desc } = data;
      const file_data = readFil("dorilar.json");

      const find_file = file_data.find((item) => item.id === requestId);

      if (!find_file) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            message: " toplmadi",
          })
        );
      }
      file_data.forEach(element => {
        if(element.id === requestId){
          element.item = item  ? item : element.item
          element.price = price  ? price : element.price
          element.desc = desc  ? desc : element.desc
        }
      })
      
      WriteFil("dorilar.json" , file_data)
      res.writeHead(200,options)
      res.end(JSON.stringify({
        message : "Updated"
      }))
    });
  }


  // DElete      

if(req.method === "DELETE" && req.url === `/del_dori/${requestId}`){
    const file_d = readFil("dorilar.json")
      const find_file = file_d.find((item) => item.id === requestId);

      if (!find_file) {
        res.writeHead(404, options);
        return res.end(
          JSON.stringify({
            message: " toplmadi",
          })
        );
      }

      file_d.forEach((item,index) =>{
        if (item.id === requestId) {
          file_d.splice(index, 1)
        }
      })

      WriteFil("dorilar.json", file_d)
      res.writeHead(200, options)
      res.end(JSON.stringify({
        message : "ochirildi"
      }))
  }


})


win.listen(3000, ()=>{
    console.log("server is  running");
    
})