let payments = document.getElementById("payments");
const api = "http://213.230.108.224:49304";






function getUsers(){
     let response = axios.get(api + "/api/v1/payment")
        .then((response) =>{
            console.log(response.data);
           payments.innerHTML = "";
            response.data.forEach(element => {
              payments.innerHTML += `
                   
                                  <div style="display: flex; border: 2px solid black; padding: 2px; background: linear-gradient(45deg, #5e69c6ff, #09ff00);">
                                    <div style=" border: 2px solid black; padding: 2px; width:200px;">${element.id}</div>
                                    <div style=" border: 2px solid black; padding: 2px; width:200px;">${element.name}</div>
                                    <div style=" border: 2px solid black; padding: 2px; width:200px;">${element.phone}</div>
                                    <div style=" border: 2px solid black; padding: 2px; width:200px;">${element.createdAt}</div>
                                    <div style=" border: 2px solid black; padding: 2px; width:200px;">${element.lastChangedAt}</div>
                                 </div>
                   



                `
            });
        })
        .catch((error) =>{
            console.log(error);
        });
}


getUsers();
