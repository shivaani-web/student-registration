const scriptURL = "https://script.google.com/macros/s/AKfycby_Mr9P5kx9e2hhNvrGMZKiXN7_1yo1XA9fL-tXqoxfYHLx-VQ9DRUhLWirKvd-mJs/exec";

document.getElementById("studentForm")
.addEventListener("submit", async function(e){

e.preventDefault();

const formData = {
name: document.getElementById("name").value,
regno: document.getElementById("regno").value,
department: document.getElementById("department").value,
year: document.getElementById("year").value,
email: document.getElementById("email").value,
phone: document.getElementById("phone").value,
gender: document.querySelector('input[name="gender"]:checked').value
};

try{

await fetch(scriptURL,{
method:"POST",
body:JSON.stringify(formData)
});

document.getElementById("message").innerText =
"Registration Successful!";

document.getElementById("studentForm").reset();

}catch(error){

document.getElementById("message").innerText =
"Error submitting form.";

}

});