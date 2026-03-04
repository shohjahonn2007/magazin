let debts = document.getElementById("debts");
const api = "http://213.230.108.224:49304";

function getUsers() {
    axios.get(api + "/api/v1/debts")
        .then((response) => {
            console.log(response.data);
            debts.innerHTML = "";
            response.data.forEach(element => {
                debts.innerHTML += `
                    <div style="display: flex; border: 2px solid black; padding: 2px; ${element.status ? "background-color: red;" : "background: linear-gradient(45deg, #5e69c6ff, #09ff00);"}">
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.id}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.clients.name}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.amount}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.createdAt}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.description}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.soldo}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.status ? "Tolanmagan" : "Tolagan"}</div>
                        <div style="border: 2px solid black; padding: 2px; width:200px;">${element.uzers}</div>

                    </div>
                `;
            });
        })
        .catch((error) => {
            console.log(error);
        });
}


getUsers();