const todoInput =document.getElementById('todoInput')
const addButton =document.getElementById('addBtn')
const todoList =document.getElementById('todoList')

const todos = JSON.parse(localStorage.getItem('todos')) || [] 

function displayTodos(){
    todoList.innerHTML=''
    todos.forEach(todo,index => {
        const li = document.createElement('li')
        const span =document.createElement('span')
        span.innerText=todo
          const editBtn =document.createElement('edtBtn')
          editBtn.textContent='Edit'
           editBtn.classList.add('Edit')
         editBtn.onclick=()=>editTask(index)

           const dltBtn =document.createElement('dltBtn')
                     dltBtn.textContent='delte'
                       dltBtn.classList.add('delete')
                        dltBtn.onclick=()=>deleteTask(index)

                        li.appendChild(span)
                         li.appendChild(editBtn)
                          li.appendChild(dltBtn)
                          todoList.appenedChild(li)

    });
    
}
function addTask(){
   const task= todoInput.ariaValueMax.trim()
   if(task=='') return
   todo.push(task)
   todoInput.value=''
   saveAndRender()

}
function  saveAndRender(){
    localStorage.setItem('todos',JSON.stringify(todos))
    displayTodos()

}
function editTask(index){
   const newTask= prompt('Edit Task', todos[index])
   todos[index]= newTask
   saveAndRender()

}
function deleteTask(index){
    todos.splice(index,1)
    saveAndRender()

}
addButton.addEventListener('click',addTask)
displayTodos()