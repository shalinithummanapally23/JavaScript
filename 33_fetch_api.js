// fetch api method is used fetch the data from the network, it is used to fetch the data from the server. we can also post the data to the server using this method.
// this method is used to fetch the data from the server, here we have to declare API address link to get the data
const data = async (api) => {
    let a = await fetch(api, Option)
    let response = await a.json()
    return response
}
data("https://api.nationalize.io/?name=nathaniel")


// we can also use the post method to send the data into the server.
// we can use the post method to send the data into the server, here we have to declare API address link to send the data.

const datafetch = async(api)=>{
    let data={
        method:'POST',
        Headers:{
            "Content-type":"application/json"
        },
        body:JSON.stringify({
            title:'abhiram',
            body:'avi',
            userId:1,
        })

    }
    let a = await fetch(api,data)
    let response=await a.json()
    return response
}
datafetch('https://jsonplaceholder.typicode.com/posts')