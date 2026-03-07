import React, { useState, useEffect, useCallback } from 'react';

// Global toast list & listeners
let toasts = [];
let listeners = [];
let toastId = 0;

function emitChange() {
    listeners.forEach(fn => fn([...toasts]));
}

/**
 * Show an in-app toast notification.
 * @param {{ title: string, body: string, icon?: string, color?: string }} opts
 * @param {number} duration - ms before auto-dismiss (default 4000)
 */
export function showToast({ title, body, icon = '🔔', color = '#6366f1' }, duration = 4000) {
    const id = ++toastId;
    toasts = [{ id, title, body, icon, color, exiting: false }, ...toasts];
    emitChange();
    // Auto-dismiss
    setTimeout(() => dismissToast(id), duration);
}

function dismissToast(id) {
    toasts = toasts.map(t => t.id === id ? { ...t, exiting: true } : t);
    emitChange();
    // Remove from DOM after animation
    setTimeout(() => {
        toasts = toasts.filter(t => t.id !== id);
        emitChange();
    }, 350);
}

export default function ToastContainer() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        listeners.push(setItems);
        return () => {
            listeners = listeners.filter(fn => fn !== setItems);
        };
    }, []);

    if (items.length === 0) return null;

    return (
        <div className="toast-container">
            {items.map(t => (
                <div
                    key={t.id}
                    className={`toast-item ${t.exiting ? 'toast-exit' : 'toast-enter'}`}
                    style={{ '--toast-accent': t.color }}
                    onClick={() => dismissToast(t.id)}
                >
                    <span className="toast-icon">{t.icon}</span>
                    <div className="toast-body">
                        <strong className="toast-title">{t.title}</strong>
                        <p className="toast-text">{t.body}</p>
                    </div>
                    <span className="toast-close">×</span>
                </div>
            ))}
        </div>
    );
}
