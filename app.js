 const textInput = document.getElementById("text");
  const dateInput = document.getElementById("date");
  const addBtn = document.getElementById("add");
  const list = document.getElementById("list");
  const filterSelect = document.getElementById("filter");



  addBtn.addEventListener("click", addTodo);
  filterSelect.addEventListener("change", render);

  function addTodo() {
    if (!textInput.value) return;

    todos.push({
      id: Date.now(),
      text: textInput.value,
      date: dateInput.value,
      completed: false,
    });

    textInput.value = "";
    dateInput.value = "";
    save();
    render();
  }

  function render() {
    list.innerHTML = "";

    let filtered = todos.filter(todo => {
      if (filterSelect.value === "active") return !todo.completed;
      if (filterSelect.value === "completed") return todo.completed;
      return true;
    });

    filtered.forEach(todo => {
      const li = document.createElement("li");
      if (todo.completed) li.classList.add("completed");

      li.innerHTML = `
        <div class="left">
          <input type="checkbox" ${todo.completed ? "checked" : ""}>
          <div>
            <span>${todo.text}</span>
            <div class="date">${todo.date || ""}</div>
          </div>
        </div>
        <span class="delete">🗑</span>
      `;

      li.querySelector("input").onchange = () => {
        todo.completed = !todo.completed;
        save();
        render();
      };

      li.querySelector(".delete").onclick = () => {
        todos = todos.filter(t => t.id !== todo.id);
        save();
        render();
      };

      list.appendChild(li);
    });
  }

  function save() {
    localStorage.setItem("todos", JSON.stringify(todos));
  }

  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  render();