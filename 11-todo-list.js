  const arr = [{
    name: 'make dinner',
    dueDate: '2022-12-22'
  }, {
    name: 'wash dishes',
    dueDate: '2022-12-22'
  }];
  renderTodolist()

  function renderTodolist (){
    let TodoHTML='';
    for (let i=0; i<arr.length; i++){
      const Todoobj=arr[i];
      const name = Todoobj.name;
      const dueDate = Todoobj.dueDate;

      const html=`
      <div>${name}</div>
      <div>${dueDate}</div>
      <button class = "del-butt" onclick="
      arr.splice(${i},1);
      renderTodolist()
      ">Delete</button>
      `;
      TodoHTML+=html;
    }
    document.querySelector('.js-todo-list').innerHTML=TodoHTML;
  }

  function addTodo() {
    const inputelement=document.querySelector('.js-name-input');
    const name = inputelement.value;

    const dateinputelement=document.querySelector('.js-input-date')
    const dueDate=dateinputelement.value;

    arr.push({name: name, dueDate:dueDate});
    console.log(arr);

    inputelement.value=''
    renderTodolist()
  }

  /*
  // Enter key working function
  function handlekey (event) {
    if (event.key==="Enter"){addTodo();}
  }
  */

  /*
  // Accumulator Pattern
  arr = [1,1,3];
  let total=0;
  for (let i=0; i<arr.length; i++) 
  {const value = arr[i]
    total += value;
    console.log(total)
  }
    */

