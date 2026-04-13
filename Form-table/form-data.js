// Clear previous data on page load
window.onload = () => {
    localStorage.removeItem('formData'); // optional: clear specific key
    dataArr = []; // empty your array as wellt 
    renderTable(); // optional: render empty table
}

// Your existing array
let dataArr = [];
let editingIndex = null;

const handleSubmit = (e) => {
    e.preventDefault();

    let inputs = document.querySelectorAll('input:not([type="submit"])');
    let dataobj = {};

    inputs.forEach(input => {
        dataobj[input.placeholder] = input.value;
    });

    if (editingIndex !== null) {
        dataArr[editingIndex] = dataobj;
        editingIndex = null;
    } else {
        dataArr.push(dataobj);
    }

    // Save to localStorage
    localStorage.setItem('formData', JSON.stringify(dataArr));

    renderTable();
    e.target.reset();
}

const renderTable = () => {
    let table = `<table>
                    <tr>
                        <th>Name</th>
                        <th>Age</th>
                        <th>City</th>
                        <th>Email</th>
                        <th>Edit</th>
                    </tr>`;

    dataArr.forEach((entry, index) => {
        table += `<tr>
                    <td>${entry.Name}</td>
                    <td>${entry.Age}</td>
                    <td>${entry.City}</td>
                    <td>${entry.Email}</td>
                    <td><button onclick="editEntry(${index})">Edit</button></td>
                  </tr>`;
    });

    table += `</table>`;
    document.querySelector(".inputdata").innerHTML = table;
}

const editEntry = (index) => {
    editingIndex = index;
    let entry = dataArr[index];
    let inputs = document.querySelectorAll('input:not([type="submit"])');

    inputs.forEach(input => {
        input.value = entry[input.placeholder];
    });
}
