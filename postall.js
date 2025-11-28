 let data= [
    {
          "id":"1",
          "name":"akshay"
    },
    {
          "id":"2",
          "name":"rahul"
    },
    {
          "id":"1",
          "name":"hardhik"
    }
  ]

  let options={
    "method":"POST",
    "headers":{
        "Content-Type":"application/json"
    }
  }
  for(i=0;i<data.length;i++){
    let obj=data[i]
    options.body=JSON.stringify(obj)
    fetch("http://localhost:3000/data",options)
    .then(res=>{
        if(res.ok){
            console.log(res.status,res.statusText);
               }
        else{
            console.log("something went wrong");          
        }
    }).catch(data=>console.log(data)
    )
}
