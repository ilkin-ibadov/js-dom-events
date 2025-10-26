// const elementsByTagname = Array.from(document.getElementsByTagName("h1"))
// const elementsByClassname = Array.from(document.getElementsByClassName("hello"))
const h1 = document.getElementById("h1")

// h1.innerText = "<span>New text</span>"
// h1.innerHTML = "<span>New text</span>"

// h1.style.color = "red"
// h1.style.backgroundColor = "green"
// h1.classList.add("text-red-500","bg-green-400")
// h1.classList.remove("bg-green-400")
// const classExists = h1.classList.contains("bg-green-400")
// console.log(classExists)

const body = document.getElementById("body")

const darkmodeToggle = document.getElementById("darkmodeToggle")

darkmodeToggle.addEventListener("click", () => {
    body.classList.toggle("bg-black")
    h1.classList.toggle("text-white")

    const isDarkmodeActive = body.classList.contains("bg-black")

    darkmodeToggle.innerText = isDarkmodeActive ? "Disable Darkmode" : "Enable Darkmode"
})

// darkmodeToggle.addEventListener("mouseover", () => {
//     darkmodeToggle.classList.add("bg-green-400")
// })

const firstnameInput = document.getElementById("firstnameInput")
const lastnameInput = document.getElementById("lastnameInput")
const emailInput = document.getElementById("emailInput")
const passwordInput = document.getElementById("passwordInput")

const registerBtn = document.getElementById("registerBtn")

registerBtn.addEventListener("click", (e) => {
    e.preventDefault()
    const userInfo = {
        firstname: firstnameInput.value,
        lastname: lastnameInput.value,
        email: emailInput.value,
        password: passwordInput.value
    }

    console.log(userInfo)
})


passwordInput.setAttribute("", "")