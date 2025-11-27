
const fs= require("fs")

const readFil = (fileName) =>{
    return JSON.parse(fs.readFileSync(`./data/${fileName}`, "utf-8"))
}

const WriteFil = (fileName, data) => {
    return fs.writeFileSync(`./data/${fileName}`,JSON.stringify(data, null, 4))
}

module.exports = {
    readFil,
    WriteFil
}
