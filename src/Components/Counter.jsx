import React from 'react';
import { useState } from 'react'
import './Counter.css'

const Counter = () => {
    // const is my state variable that will be getting updated 
    // setCount is a function that will do the updating to my state variable
    // useState is the react hook that allows us to crate state variables and useState functions
    const [todos, setTodos] = useState([


    ]);
    const [newTodo, setNewTodo] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();

        if (newTodo.trim() === "") {
            return;
        }

        setTodos(prevTodo => [
            ...prevTodo,
            {
                id: Date.now(),
                text: newTodo,
                completed: false
            }
        ]);

        setNewTodo("");
    };



    const deleteTodo = (id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }

    const toggleTodo = (id) => {
        setTodos(prevTodos => 
            prevTodos.map(todo =>
                todo.id === id 
                ? { ...todo, completed: !todo.completed }
                : todo
            )
        );
    }


  return (
    <div>
        <h1>List </h1>
            <h1 className="todo-heading">To Do List</h1>

        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={newTodo}
                onChange={(e) => setNewTodo(e.target.value)}
                placeholder=""
                className="todo-input"
            />
            <button type="submit">Add Todo</button>
        </form>

        {todos.length ===0 ? (
            <p className="empty-message">None Yet? Add one above! *click on listed item to mark complete*</p>
        ) : (
            <ul>
                {todos.map(todo => (
                    <li key={todo.id}>
                        <span
                            className={`todo-text ${todo.completed ? 'completed' : ''}`} 
                            onClick={() => toggleTodo(todo.id)}>
                               
                                {todo.text}

                        </span>
                        <button onClick={()=> deleteTodo(todo.id)}
                        className="delete-button"   
                        >
                                Delete
                            </button>                       
                        </li>
                ))}
            </ul>
        )}
    </div>
  )
}

export default Counter