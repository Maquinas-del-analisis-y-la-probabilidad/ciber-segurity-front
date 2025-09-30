const form = document.getElementById('login-form')
const invalidLog = document.getElementById('invalid-login')

form.addEventListener("submit", async function(event) {
    event.preventDefault();

    const formData = new FormData(form)
    const params = new URLSearchParams(formData);

    const url = 'http://localhost:8000/login?' + params.toString();

    const response = await fetch(url)

    if (!response.ok) {
        invalidLog.innerText = "incorrect password"
        console.log(response.text)
    } else {
        invalidLog.innerText = "correct password"
        invalidLog.className = "text-blue-500"
        const data = await response.json()
        console.log(data)
    }
})