fetch("http://localhost:3000/data",{
    "methd":"GET"
}).then(res=>res.json())
.then(data=>{
    for(i=0;i<data.length;i++){
        fetch(`http://localhost:3000/data/${data[i].id}`,{
            "method":"DELETE"
        }).then(res=>{
            if(res.ok){
                console.log(res.status,res.statusText);      
            }
            else{
                console.log("something went wrong");           
            }
        })
    }
}).catch(data=>console.log(data)
)