let p = document.querySelector("p");

fetch('dummyJ.json')
    .then(response => response.json())  
    .then(data => {
        console.log(data);
        let table = document.querySelector("table");
        data.forEach(user => { 
            let row = ` <tr>
                            <td>${user.id}</td>
                            <td>${user.name}</td>
                            <td>${user.username}</td>
                            <td>${user.email}</td>
                        </tr>`;
            table.innerHTML += row;
        });
    })
    .catch(err => { console.log(err) });