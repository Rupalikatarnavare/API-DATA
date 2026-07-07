// Task 4

function changeColor(){

    const colors = [
        "lightblue",
        "lightgreen",
        "lightpink",
        "lightyellow",
        "lavender"
    ];

    const randomColor =
    colors[Math.floor(Math.random()*colors.length)];

    document.body.style.backgroundColor = randomColor;
}


// Task 5

function loadData(){

fetch("https://jsonplaceholder.typicode.com/posts/1")

.then(response => response.json())

.then(data => {

document.getElementById("apiData").innerHTML =

`
<h3>${data.title}</h3>
<p>${data.body}</p>
`;

});

}


// Task 6

function validateForm(){

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

if(name.trim() === ""){

alert("Please enter your name");

return false;
}

if(email.trim() === ""){

alert("Please enter your email");

return false;
}

alert("Form Submitted Successfully!");

return true;
}