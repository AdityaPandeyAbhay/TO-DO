let todoList = JSON.parse(localStorage.getItem('todoList')) ||  
[ 
  {
    iteam:'buy groceries',
    dueDate:`31/08/2025`
  }, 
  { 
    iteam:'wash car',
    dueDate:`31/08/2025`
  }, 
  {
    iteam:'pay bills',
    dueDate:`31/08/2025`
  }
];
function saveTodos(){
  localStorage.setItem('todoList',JSON.stringify(todoList));
}

function addTodo() {
  let inputElement = document.querySelector('#todo-input');
  let dateElement = document.querySelector('#todo-date');
  let todoIteam = inputElement.value.trim();
  let todoDate = dateElement.value;
  if (todoIteam === '' || todoDate === '') {
    alert('Please enter a valid todo and due date.');
    return;
  }
  todoList.push({iteam:todoIteam,dueDate:todoDate});
  inputElement.value = '';
  dateElement.value = '';
  saveTodos();
  displayIteams();
}

function displayIteams(){
  let containerElement = document.querySelector('.todo-container ');
  let newHtml = '';
  for (let i = 0; i < todoList.length; i++) 
    {
    let {iteam,dueDate} = todoList[i];
    newHtml += `    
     <span>${iteam}</span>
     <span>${dueDate}</span>  
    <button class="btn-delete" onclick = "deleteTodo(${i});
    displayIteams();">Delete</button> 
    
    `;
  }
  containerElement.innerHTML = newHtml;
}
function deleteTodo(index){
  todoList.splice(index,1);
  saveTodos();
  displayIteams();
}
displayIteams();