const btn = document.getElementById("loadBtn");
const list = document.getElementById("userList");



btn.addEventListener("click",loadUsers);


async function loadUsers(){
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();

    list.innerHTML ="";

    data.forEach(function(user) {
            const li = document.createElement("li");
            li.innerText = user.name;
            list.appendChild(li);
    });
}

