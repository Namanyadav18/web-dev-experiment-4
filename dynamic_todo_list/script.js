/*
    Project : Dynamic To-Do List
    Name    : Naman
    Date    : 2026-04-23
*/

// ── Add Task on Enter key press ───────────────────────────────────────────────
document.getElementById('task-input').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') addTask();
});

// ── Add a new task to the list ────────────────────────────────────────────────
function addTask() {
    const input    = document.getElementById('task-input');
    const errorMsg = document.getElementById('error-msg');
    const text     = input.value.trim();

    // Prevent empty tasks
    if (!text) {
        errorMsg.style.display = 'block';
        input.focus();
        return;
    }
    errorMsg.style.display = 'none';

    // Create list item
    const li = createTaskItem(text);
    document.getElementById('task-list').appendChild(li);

    // Clear input
    input.value = '';
    input.focus();

    updateCounter();
}

// ── Build a task <li> element ─────────────────────────────────────────────────
function createTaskItem(text) {
    const li = document.createElement('li');
    li.className = 'task-item';

    // Checkbox (Bonus Task 6)
    const checkbox = document.createElement('input');
    checkbox.type      = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.addEventListener('change', () => {
        li.classList.toggle('done', checkbox.checked);
        updateCounter();
    });

    // Task text span
    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = text;

    // Edit button
    const editBtn = document.createElement('button');
    editBtn.className   = 'btn-edit';
    editBtn.textContent = '✏️ Edit';
    editBtn.onclick     = () => enableEdit(li, span, editBtn, deleteBtn);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className   = 'btn-delete';
    deleteBtn.textContent = '🗑️ Delete';
    deleteBtn.onclick     = () => deleteTask(li);

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    return li;
}

// ── Enable inline editing of a task ──────────────────────────────────────────
function enableEdit(li, span, editBtn, deleteBtn) {
    // Replace span with input field
    const input = document.createElement('input');
    input.type      = 'text';
    input.className = 'edit-input';
    input.value     = span.textContent;
    li.replaceChild(input, span);

    // Replace Edit/Delete with Save/Cancel
    const saveBtn = document.createElement('button');
    saveBtn.className   = 'btn-save';
    saveBtn.textContent = '💾 Save';
    saveBtn.onclick     = () => saveEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn);

    const cancelBtn = document.createElement('button');
    cancelBtn.className   = 'btn-cancel';
    cancelBtn.textContent = '✖ Cancel';
    cancelBtn.onclick     = () => cancelEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn);

    li.replaceChild(saveBtn,   editBtn);
    li.replaceChild(cancelBtn, deleteBtn);

    input.focus();

    // Save on Enter key
    input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') saveEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn);
        if (e.key === 'Escape') cancelEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn);
    });
}

// ── Save edited task ──────────────────────────────────────────────────────────
function saveEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn) {
    const newText = input.value.trim();
    if (!newText) {
        input.style.border = '1.5px solid red';
        return;
    }
    span.textContent = newText;

    // Restore original elements
    li.replaceChild(span,      input);
    li.replaceChild(editBtn,   saveBtn);
    li.replaceChild(deleteBtn, cancelBtn);
}

// ── Cancel editing ────────────────────────────────────────────────────────────
function cancelEdit(li, input, span, saveBtn, cancelBtn, editBtn, deleteBtn) {
    li.replaceChild(span,      input);
    li.replaceChild(editBtn,   saveBtn);
    li.replaceChild(deleteBtn, cancelBtn);
}

// ── Delete a task with slide-out animation ────────────────────────────────────
function deleteTask(li) {
    li.classList.add('removing');
    li.addEventListener('transitionend', () => {
        li.remove();
        updateCounter();
    });
}

// ── Update task counters ──────────────────────────────────────────────────────
function updateCounter() {
    const all       = document.querySelectorAll('.task-item');
    const completed = document.querySelectorAll('.task-item.done');
    const total     = all.length;
    const done      = completed.length;
    const pending   = total - done;

    document.getElementById('total-count').textContent   = `Total: ${total}`;
    document.getElementById('pending-count').textContent = `Pending: ${pending}`;
    document.getElementById('done-count').textContent    = `Completed: ${done}`;
}
