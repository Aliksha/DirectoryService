"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { Input } from "@/shared/ui/input";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Badge } from "@/shared/ui/badge";
import { Checkbox } from "@/shared/ui/checkbox";
import { useTodos } from "./hooks/use-todos";

export default function Todo() {
    const [input, setInput] = useState("");
    const { todos, count, addTodo, toggleTodo, deleteTodo } = useTodos();

    const handleAdd = () => {
        addTodo(input);
        setInput("");
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold">Tasks</h2>
                <Badge variant="outline">left: {count}</Badge>
            </div>

            <div className="flex gap-2">
                <Input
                    placeholder="note"
                    className="flex-1"
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={(event) => event.key === "Enter" && handleAdd()}
                />
                <Button onClick={handleAdd} disabled={!input.trim()}>
                    add the task
                </Button>
            </div>

            <div className="space-y-3">
                {todos.length === 0 && <p className="text-sm text-muted-foreground">no tasks</p>}
                {todos.map((todo) => (
                    <Card key={todo.id}>
                        <CardHeader>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <Checkbox
                                        checked={todo.completed}
                                        onCheckedChange={() => toggleTodo(todo.id)}
                                    />
                                    <CardTitle className="text-lg">{todo.text}</CardTitle>
                                </div>

                                <div className="flex items-center gap-2">
                                    <Badge variant={todo.completed ? "default" : "secondary"}>
                                        {todo.completed ? "done" : "in process"}
                                    </Badge>
                                    <Button
                                        variant="ghost"
                                        onClick={() => deleteTodo(todo.id)}
                                        className="size-8 p-0 text-muted-foreground hover:text-destructive"
                                    >
                                        <X className="size-4 shrink-0" />
                                    </Button>
                                </div>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground">Task #{todo.id}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
