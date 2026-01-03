const client = require("./client")


const initalizeList = async () => {
    
        await client.lpush("message","hehehehe")
        await client.lpush("message","hehehehe")
        await client.lpush("message","hehehehe")
        await client.lpush("message","hehehehe")

        const result = await client.rpop("message")
        console.log("current list is :",result)

}
initalizeList()