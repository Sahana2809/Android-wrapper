import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';
import ToastContainer from './components/ToastContainer';
import { getTasks, createTask, updateTask, deleteTask } from './services/api';
import {
    initNotifications,
    sendTaskCreatedNotification,
    sendTaskCompletedNotification,
    scheduleReminderNotification
} from './services/notifications';

export default function App() {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [notifReady, setNotifReady] = useState(false);

    // Init notifications on mount
    useEffect(() => {
        initNotifications().then(granted => {
            setNotifReady(granted);
        });
    }, []);

    // Fetch tasks on mount
    useEffect(() => {
        fetchTasks();
    }, []);

    async function fetchTasks() {
        try {
            setLoading(true);
            const data = await getTasks();
            setTasks(data);
            setError(null);
        } catch (err) {
            setError('Failed to load tasks. Make sure the server is running.');
        } finally {
            setLoading(false);
        }
    }

    async function handleCreate(taskData) {
        try {
            const newTask = await createTask(taskData);
            setTasks(prev => [newTask, ...prev]);
            // Fire notification
            await sendTaskCreatedNotification(newTask);
            // Schedule reminder if set
            if (newTask.reminderTime) {
                await scheduleReminderNotification(newTask);
            }
        } catch (err) {
            setError('Failed to create task.');
        }
    }

    async function handleToggle(task) {
        try {
            const updated = await updateTask(task._id, { completed: !task.completed });
            setTasks(prev => prev.map(t => t._id === updated._id ? updated : t));
            if (updated.completed) {
                await sendTaskCompletedNotification(updated);
            }
        } catch (err) {
            setError('Failed to update task.');
        }
    }

    async function handleDelete(id) {
        try {
            await deleteTask(id);
            setTasks(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            setError('Failed to delete task.');
        }
    }

    return (
        <div className="app">
            <div className="app-bg" />
            <ToastContainer />
            <div className="container">
                <Header taskCount={tasks.length} />

                {error && (
                    <div className="error-banner" onClick={() => setError(null)}>
                        <span>{error}</span>
                        <span className="error-dismiss">×</span>
                    </div>
                )}

                <TaskForm onSubmit={handleCreate} />

                {loading ? (
                    <div className="loader">
                        <div className="spinner" />
                        <p>Loading tasks...</p>
                    </div>
                ) : (
                    <TaskList
                        tasks={tasks}
                        onToggle={handleToggle}
                        onDelete={handleDelete}
                    />
                )}

                <footer className="footer">
                    <p>Task Reminder App • MERN + Capacitor</p>
                </footer>
            </div>
        </div>
    );
}
