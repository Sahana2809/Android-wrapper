import React from 'react';
import { sendDemoNotification } from '../services/notifications';

export default function Header({ taskCount }) {
    return (
        <header className="header">
            <div className="header-content">
                <div className="header-left">
                    <div className="header-icon">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        </svg>
                    </div>
                    <div>
                        <h1 className="header-title">Task Reminder</h1>
                        <p className="header-subtitle">
                            {taskCount === 0
                                ? 'No tasks yet — add one below!'
                                : `${taskCount} task${taskCount !== 1 ? 's' : ''} in your list`}
                        </p>
                    </div>
                </div>
                <button className="btn btn-notification" onClick={sendDemoNotification} title="Test Notification">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                        <line x1="1" y1="1" x2="23" y2="23" stroke="none" />
                    </svg>
                    Test Alert
                </button>
            </div>
        </header>
    );
}
