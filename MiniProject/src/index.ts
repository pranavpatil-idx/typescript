// function person(msg: string) {
//     console.log(msg)
// }

// person("Where are you?")

// typescript non-null assertions 

// const btn = document.getElementById("btn")!;

// const btn = document.getElementById("btn");

// btn?.addEventListener("click", function () {
//     alert("Clickedddd!!!!!!!!!!")
// })

// Type Assertions with DOM

// let animal: unknown = "Hello"

// const printAnimal = (animal as string).length

// const btn = document.getElementById("btn");
// const todo = document.getElementById("todo")! as HTMLInputElement;
// const todo = document.getElementById("todo");

// (<HTMLInputElement>todo).value // generics

// btn?.addEventListener("click", function () {
//     alert(todo.value)
//     todo.value = "";
// })

// working with events

// const form = document.querySelector("form")!;

// function handleSubmit (e: SubmitEvent) {
//     e.preventDefault()
//     console.log("Submitted!")
// }

// form.addEventListener("submit", handleSubmit)

// form.addEventListener("submit", function (e) {
//     e.preventDefault()
//     console.log("Submitted!")
// })

// simple todo list

interface Todo {
    text: string,
    completed: boolean
}

const todo = document.getElementById("todo")! as HTMLInputElement;
const form = document.querySelector("form");
const list = document.getElementById("todoUL")!;

const todos: Todo[] = readTodos();
todos.forEach(createTodo)

function readTodos(): Todo[] {
    const todosJSON = localStorage.getItem("todos")
    if(todosJSON === null) return [];
    return (JSON.parse(todosJSON));
}

function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

function handleSubmit(e: SubmitEvent) {
    e.preventDefault();
    const newTodo: Todo = {
        text: todo.value,
        completed: false
    }
    createTodo(newTodo)
    todos.push(newTodo);
    saveTodo()
    todo.value = "";
}

function createTodo(todo: Todo) {
    const newLi = document.createElement("li")
    const checkbox = document.createElement("input")
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed
    checkbox.addEventListener("change", function () {
        todo.completed = checkbox.checked;
        saveTodo()
    })
    newLi.append(todo.text);
    newLi.append(checkbox);
    list.append(newLi);
}

form?.addEventListener("submit", handleSubmit)