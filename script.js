// Todo App Functionality - Only runs on projects.html
if (document.getElementById('todo-input')) {
    document.addEventListener('DOMContentLoaded', function() {
        const todoInput = document.getElementById('todo-input');
        const addTodoBtn = document.getElementById('add-todo');
        const todoList = document.getElementById('todo-list');

        // Add new todo
        addTodoBtn.addEventListener('click', addTodo);
        todoInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addTodo();
            }
        });

        function addTodo() {
            const todoText = todoInput.value.trim();
            if (todoText === '') return;

            const li = document.createElement('li');
            li.innerHTML = `
                <span>${todoText}</span>
                <button class="delete-btn">Delete</button>
            `;

            // Toggle complete on click
            li.addEventListener('click', function() {
                li.classList.toggle('completed');
            });

            // Delete todo
            li.querySelector('.delete-btn').addEventListener('click', function(e) {
                e.stopPropagation();
                li.remove();
            });

            todoList.appendChild(li);
            todoInput.value = '';
        }
    });
}
