const btnEl = document.querySelector('.btn')
const inputEl = document.getElementById('input')
const copyEl = document.querySelector('.fa-clone')
const alertContainer = document.querySelector('.alert-container')

btnEl.addEventListener('click', ()=>{
    createPassword()
})
copyEl.addEventListener('click', ()=>{
    copyPassword()
    alertContainer.classList.remove('active')
    setTimeout(()=>{
        alertContainer.classList.add('active')
    },2000)
})
function createPassword(){
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?'
    const passwordLength = 14
    let password = ''
    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length)
        password += chars.substring(randomNum, randomNum + 1)
    }
    inputEl.value = password
    alertContainer.innerText = password + " copied!"
    
}
function copyPassword(){
    inputEl.select()
    inputEl.setSelectionRange(0,9999);
    navigator.clipboard.writeText(inputEl.value)
    
}