const input = document.querySelector('#todoinput');
document.querySelector('#submit').addEventListener('click', () => {
    const inputdata = input.value.trim();
    if (!inputdata) return;
    input.value = '';

    const todo_el = document.createElement('div');
    todo_el.classList.add('todoitem');

    const todo_content = document.createElement('div');
    todo_el.appendChild(todo_content);

    const todoinputel = document.createElement('input');
    todoinputel.classList.add('text');
    todoinputel.type = 'text';
    todoinputel.value = inputdata;
    todoinputel.setAttribute('readonly', 'readonly');
    todo_content.appendChild(todoinputel);

    const todo_actions_el = document.createElement('div');
    todo_actions_el.classList.add('action-items');

    const todo_done_el = document.createElement('i');
    todo_done_el.classList.add('fa-solid', 'fa-check');

    const todo_edit_el = document.createElement('i');
    todo_edit_el.classList.add('fa-solid', 'fa-pen-to-square', 'edit');

    const todo_del_el = document.createElement('i');
    todo_del_el.classList.add('fa-solid', 'fa-trash');

    todo_actions_el.appendChild(todo_done_el);
    todo_actions_el.appendChild(todo_edit_el);
    todo_actions_el.appendChild(todo_del_el);

    todo_el.appendChild(todo_content);
    todo_el.appendChild(todo_actions_el);

    document.querySelector('.todolist').appendChild(todo_el);

    // ✅ Mark as Done
    todo_done_el.addEventListener('click', () => {
        todoinputel.classList.add('done');
        todo_done_el.style.color = 'green'; // optional: visual feedback
    });

    // ✏️ Edit / Save Toggle
    todo_edit_el.addEventListener('click', () => {
        if (todo_edit_el.classList.contains('edit')) {
            todo_edit_el.classList.remove('edit', 'fa-pen-to-square');
            todo_edit_el.classList.add('save', 'fa-x');
            todoinputel.removeAttribute('readonly');
            todoinputel.focus();
        } else {
            todo_edit_el.classList.remove('save', 'fa-x');
            todo_edit_el.classList.add('edit', 'fa-pen-to-square');
            todoinputel.setAttribute('readonly', 'readonly');
        }
    });

    // 🗑 Delete
    todo_del_el.addEventListener('click', () => {
        todo_el.remove();
    });
});