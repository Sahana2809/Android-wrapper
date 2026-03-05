import React, { useState } from 'react';

export default function TaskForm({ onSubmit }) {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [reminderTime, setReminderTime] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onSubmit({
            title: title.trim(),
            description: description.trim(),
            priority,
            reminderTime: reminderTime ? new Date(reminderTime).toISOString() : null
        });

        setTitle('');
        setDescription('');
        setPriority('medium');
        setReminderTime('');
        setIsExpanded(false);
    };

    return (
        <form className="task-form" onSubmit={handleSubmit}>
            <div className="form-main-row">
                <input
                    id="task-title-input"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    onFocus={() => setIsExpanded(true)}
                    placeholder="What do you need to remember?"
                    className="input input-title"
                    required
                />
                <button type="submit" className="btn btn-primary" id="add-task-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="12" y1="5" x2="12" y2="19" />
                        <line x1="5" y1="12" x2="19" y2="12" />
                    </svg>
                    Add
                </button>
            </div>

            <div className={`form-details ${isExpanded ? 'expanded' : ''}`}>
                <textarea
                    id="task-description-input"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Add a description (optional)"
                    className="input input-description"
                    rows={2}
                />

                <div className="form-row">
                    <div className="form-group">
                        <label className="form-label">Priority</label>
                        <div className="priority-selector">
                            {['low', 'medium', 'high'].map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    className={`priority-btn priority-${p} ${priority === p ? 'active' : ''}`}
                                    onClick={() => setPriority(p)}
                                >
                                    {p.charAt(0).toUpperCase() + p.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="form-group">
                        <label className="form-label">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ marginRight: 4, verticalAlign: 'middle' }}>
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            Remind me at
                        </label>
                        <input
                            id="task-reminder-input"
                            type="datetime-local"
                            value={reminderTime}
                            onChange={(e) => setReminderTime(e.target.value)}
                            className="input input-reminder"
                        />
                    </div>
                </div>
            </div>
        </form>
    );
}
