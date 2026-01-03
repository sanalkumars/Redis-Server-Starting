const client = require("./client")


const settingValue = async () => {

    await client.mset({
        "user:1": "kannan",
        "user:2": "sanal",
        "user:3": "arun"
    });
    console.log("value added to the redis server for cacheing ")
    // setting an auto expering value in redis 
    await client.expire("user:3", 10)
}

settingValue()

const workingWithRedisString = async () => {
    const result = await client.get("name");
    const res = await client.mget("name", "user:1")

    console.log("result got is :", result)
    console.log("res got is :", res)
}

workingWithRedisString();