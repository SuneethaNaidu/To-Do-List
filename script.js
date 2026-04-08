var btn = document.querySelector('#btn')
var tasklist = document.querySelector('#task-list')
var task = document.querySelector('input')

btn.addEventListener('click', () => {

    let temp = task.value.trim()

    if (temp !== '') {

        let liele = document.createElement('li')
        liele.innerText = temp
        liele.addEventListener('click', () => {
            liele.classList.toggle('completed')
        })
        tasklist.appendChild(liele)
        task.value = ''
    }
})