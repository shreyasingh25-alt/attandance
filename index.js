function markAttendance(){
    let name = document.getElementById("name").value;

    if (name ===""){
        alert("Enter name");
        return;


    }

    let now = new Date();
    let date = now.toLocaleDateString();
    let time = now.toLocaleTimeString();

    let table = document.getElementById("data");

    let row = table.insertRow();

    row.insertCell(0).innerHTML = name;
    row.insertCell(1).innerHTML = date;
    row.insertCell(2).innerHTML = time;

    document.getElementById("name").value="";


}

e