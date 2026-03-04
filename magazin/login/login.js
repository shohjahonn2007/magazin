let users = document.getElementById("user");
let client = document.getElementById("client");

const api = "http://213.230.108.224:49304";


function getClients() {
        let response = axios.get(api+"/api/v1/login")
        .then((response) => {
            console.log(response.data);
            clients.innerHTML = "";
            response.data.forEach(element => {
                client.innerHTML += `
                    <p>Phone: ${element.phone}</p>
                    <p>Name: ${element.name}</p>
                `;
            });
        })
        .catch((error) => {
            console.log(error);
        });
}

// getClients()


function login() {
    let login = document.getElementById("login").value
        let password = document.getElementById("password").value
    let obj = {
     phone: login,
     password: password,
     renemberMe: false
    }
    console.log();
    
    console.log(api+"/api/v1/auth/login");
    
       let response = axios.post(api+"/api/v1/auth/login", obj)
        .then((response) => {
            console.log(response.data.access_token);
            localStorage.setItem("access_token",response.data.access_token)
            alert("Siz muvaffaqiyatli saytga kirdiz");
            window.location.replace("../admin/admin.html")

        })
        .catch((error) => {
            console.log(error);
            alert("Parol xato yana birmarta urunib ko'ring");
        });

}


