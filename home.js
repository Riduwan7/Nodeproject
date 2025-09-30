console.log("haii");

document.getElementById("form").addEventListener("submit",async function (e) {
    e.preventDefault()

    const name = document.getElementById("name").value
    const age = document.getElementById("age").value
    const place = document.getElementById("place").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    console.log({name,age,place,email,password});

    const res=await fetch("http://localhost:3003/register",{
        method:"POST",
        headers:{"Content-type":"application/json"},
        body:JSON.stringify({name,age,place,email,password})
    })

    if (res.status == 200) {
        alert("data added successfully")
    }else{
        alert("cant add data")
    }

})
