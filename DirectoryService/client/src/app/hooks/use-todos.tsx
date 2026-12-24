import { useState } from "react";

export type TodoItem = {
    id: string;
    text: string;
    completed: boolean;
};

const INITIAL_TODOS: TodoItem[] = [
    { id: "1", text: "continue the painting", completed: false },
    { id: "2", text: "no sugar", completed: true },
    { id: "3", text: "no inst", completed: false },
];

export function useTodos() {
    const [todos, setTodos] = useState<TodoItem[]>(INITIAL_TODOS);

    const count = todos.filter((todo) => !todo.completed).length;

    const addTodo = (rawText: string) => {
        const trimmedText = rawText.trim();
        if (!trimmedText) return;

        const newTodo: TodoItem = {
            id: crypto.randomUUID(),
            text: trimmedText,
            completed: false,
        };

        setTodos((prev) => [...prev, newTodo]);
    };

    const toggleTodo = (id: string) => {
        setTodos((prev) =>
            prev.map((todo) =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    };

    const deleteTodo = (id: string) => {
        setTodos((prev) => prev.filter((todo) => todo.id !== id));
    };

    return {
        todos,
        count,
        addTodo,
        toggleTodo,
        deleteTodo,
    };
}
