// const btn = document.querySelector('.button')
// const btnn = document.querySelector('.button1')
// const body = document.body


// btn.addEventListener('click',()=>{
//   body.classList.add('dark_mode')
// })
// btnn.addEventListener('click',()=>{
//   body.classList.remove('dark_mode')
// })

const btn = document.querySelector('.button')
const body = document.body
const mode_text = document.getElementById('mode_text')
const savedthem  = localStorage.getItem('theme')

//this line of code is for localstorage logic
if(savedthem === 'dark'){
  body.classList.add('dark_mode')
  mode_text.textContent = 'Dark Mode'
  btn.textContent = 'Light Mode'
}
else{
  body.classList.remove('dark_mode')
  mode_text.textContent = 'Light Mode'
  btn.textContent = 'Dark Mode'
}

btn.addEventListener('click',()=>{
  body.classList.toggle("dark_mode")
 if(body.classList.contains("dark_mode")){
  mode_text.textContent = 'Dark Mode'
  btn.textContent = 'Light Mode'
  localStorage.setItem('theme','dark')
 }
 else{
  mode_text.textContent = 'light Mode'
  btn.textContent = 'Dark Mode'
  localStorage.setItem('theme','light')
 }
})


