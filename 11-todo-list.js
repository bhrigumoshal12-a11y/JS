const arr = [];
function addTodo() {
  const inputelement=document.querySelector('.js-name-input');
  const name = inputelement.value;
  console.log(name);

  arr.push(name);
  console.log(arr);

  inputelement.value=''
}

function handlekey (event) {
  if (event.key==="Enter"){addTodo();}
}

