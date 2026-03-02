import React, { useState } from 'react';
import './TodoList.css';

const TodoList = () => {
    // Состояние для списка задач
    const [todos, setTodos] = useState([]);
    
    // Состояние для нового текста задачи
    const [newTodoText, setNewTodoText] = useState('');
    
    // Состояние для редактирования (принимается id задачи или null)
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState('');

    // Добавление новой задачи
    const handleAddTodo = (event) => {
        event.preventDefault();

        const newTodo = {
            id: Date.now(), 
            text: newTodoText, 
            completed: false 
        };

        // Создаем новый массив задач, добавляя новую задачу в конец
        const updatedTodos = todos.concat(newTodo);
        setTodos(updatedTodos);
        setNewTodoText('');
    };

    // Переключение статуса задачи (выполнено / не выполнено)
    const toggleTodo = (id) => {
        const updatedTodos = todos.map(function(todo) {
            if (todo.id === id) {
                const updatedTodo = {
                    id: todo.id,
                    text: todo.text,
                    completed: !todo.completed
                };
                return updatedTodo;
            } else {
                return todo;
            }
        });
        setTodos(updatedTodos);
    };

    // Начало редактирования
    const startEditing = (todo) => {
        setEditingId(todo.id);
        setEditText(todo.text);
    };

    const saveEdit = (id) => {
        // Создаем новый массив задач с обновленным текстом
        const updatedTodos = todos.map(function(todo) {
            if (todo.id === id) {
                const updatedTodo = {
                    id: todo.id,
                    text: editText,
                    completed: todo.completed
                };
                return updatedTodo;
            } else {
                return todo;
            }
        });

        setTodos(updatedTodos);
        setEditingId(null);
        setEditText('');
    };

    // Отмена редактирования
    const cancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    // Удаление задачи
    const deleteTodo = (id) => {
        const remainingTodos = todos.filter(function(todo) {
            if (todo.id !== id) {
                return true;
            } else {
                return false;
            }
        });
        setTodos(remainingTodos);
    };

    // Статистика
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const remaining = total - completed;

    return (
        <div className="todo-container">
            <h2>Список задач</h2>
            
            <form onSubmit={handleAddTodo} className="add-form">
                <input
                    type="text"
                    value={newTodoText}
                    onChange={(e) => setNewTodoText(e.target.value)}
                    placeholder="Введите новую задачу..."
                    className="todo-input"
                />
                <button type="submit" className="add-button">Добавить</button>
            </form>

            <div className="stats-container">
                <div>Всего записей: {total}</div>
                <div>Выполнены: {completed}</div>
                <div>Не выполнены: {remaining}</div>
            </div>

            {todos.length === 0 ? (
                <p className="empty-message">Список задач пуст. Добавьте первую!</p>
            ) : (
                <ul className="tasks-list">
                    {todos.map(todo => (
                        <li key={todo.id} className={`task-item ${todo.completed ? 'completed' : ''}`}>
                            {editingId === todo.id ? (
                                <>
                                    <input 
                                        type="text" 
                                        value={editText} 
                                        onChange={(e) => setEditText(e.target.value)} 
                                        autoFocus 
                                        className="edit-input"
                                    />
                                    <button onClick={() => saveEdit(todo.id)} className="confirm-button">Подтвердить</button>
                                    <button onClick={cancelEdit} className="cancel-button">Отменить</button>
                                </>
                            ) : (
                                <>
                                    <input 
                                        type="checkbox" 
                                        checked={todo.completed} 
                                        onChange={() => toggleTodo(todo.id)} 
                                        className="task-checkbox"
                                    />
                                    <span className="task-text">{todo.text}</span>
                                    <button onClick={() => startEditing(todo)} className="edit-button">Изменить</button>
                                    <button onClick={() => deleteTodo(todo.id)} className="delete-button">Удалить</button>
                                </>
                            )}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default TodoList;