"use strict";
// function person(msg: string) {
//     console.log(msg)
// }
const todo = document.getElementById("todo");
const form = document.querySelector("form");
const list = document.getElementById("todoUL");
const todos = readTodos();
todos.forEach(createTodo);
function readTodos() {
    const todosJSON = localStorage.getItem("todos");
    if (todosJSON === null)
        return [];
    return (JSON.parse(todosJSON));
}
function saveTodo() {
    localStorage.setItem("todos", JSON.stringify(todos));
}
function handleSubmit(e) {
    e.preventDefault();
    const newTodo = {
        text: todo.value,
        completed: false
    };
    createTodo(newTodo);
    todos.push(newTodo);
    saveTodo();
    todo.value = "";
}
function createTodo(todo) {
    const newLi = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", function () {
        todo.completed = checkbox.checked;
        saveTodo();
    });
    newLi.append(todo.text);
    newLi.append(checkbox);
    list.append(newLi);
}
form === null || form === void 0 ? void 0 : form.addEventListener("submit", handleSubmit);
