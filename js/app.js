// 1) Data — source of truth
const todos = [];

// 2) DOM references (once)
const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const countTotal = document.getElementById("count-total");
const countDone = document.getElementById("count-done");

// 3) Helpers
function makeId() {
  return Date.now().toString() + Math.random().toString(16).slice(2);
}

function updateStats() {
  countTotal.textContent = todos.length;
  countDone.textContent = todos.filter((t) => t.done).length;
}

// 4) Draw entire list from array
function render() {
  list.innerHTML = "";

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " completed" : "");

    const span = document.createElement("span");
    span.className = "text";
    span.textContent = todo.text;

    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.textContent = todo.done ? "Undo" : "Done";
    doneBtn.onclick = () => {
      todo.done = !todo.done;
      render();
    };

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.textContent = "Delete";
    delBtn.onclick = () => {
      const i = todos.findIndex((t) => t.id === todo.id);
      if (i !== -1) todos.splice(i, 1);
      render();
    };

    li.append(span, doneBtn, delBtn);
    list.appendChild(li);
  });

  updateStats();
}

// 5) Add on form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;

  todos.push({ id: makeId(), text, done: false });
  input.value = "";
  render();
});

// 6) Initial paint
render();