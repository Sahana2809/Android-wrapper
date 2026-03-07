import { Capacitor } from '@capacitor/core';
import { LocalNotifications } from '@capacitor/local-notifications';
import { showToast } from '../components/ToastContainer';

const isNative = Capacitor.isNativePlatform();

/**
 * Initialize notification permissions.
 * Returns true if notifications are available.
 */
export async function initNotifications() {
    if (!isNative) {
        // In the browser, use the Web Notification API if available
        if ('Notification' in window) {
            const perm = await Notification.requestPermission();
            return perm === 'granted';
        }
        // In-app toasts always work
        return true;
    }

    // On native (Android), use Capacitor Local Notifications
    const perm = await LocalNotifications.requestPermissions();
    return perm.display === 'granted';
}

/**
 * Send a notification when a task is created.
 */
export async function sendTaskCreatedNotification(task) {
    const title = '✅ Task Created';
    const body = `"${task.title}" has been added to your reminders.`;

    if (isNative) {
        await LocalNotifications.schedule({
            notifications: [{
                title,
                body,
                id: Date.now(),
                schedule: { at: new Date(Date.now() + 1000) },
                sound: 'default',
                smallIcon: 'ic_stat_icon_config_sample',
                iconColor: '#6366f1'
            }]
        });
    } else {
        // Show in-app toast (always visible)
        showToast({ title, body, icon: '✅', color: '#6366f1' });
        // Also try browser notification
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body });
        }
    }
}

/**
 * Schedule a reminder notification for a task.
 */
export async function scheduleReminderNotification(task) {
    if (!task.reminderTime) return;

    const reminderDate = new Date(task.reminderTime);
    if (reminderDate <= new Date()) return; // Skip past reminders

    const title = '⏰ Task Reminder';
    const body = `Don't forget: "${task.title}"`;

    if (isNative) {
        await LocalNotifications.schedule({
            notifications: [{
                title,
                body,
                id: parseInt(task._id?.slice(-6), 16) || Date.now(),
                schedule: { at: reminderDate },
                sound: 'default',
                smallIcon: 'ic_stat_icon_config_sample',
                iconColor: '#f59e0b'
            }]
        });
    } else {
        showToast({ title, body, icon: '⏰', color: '#f59e0b' });
    }
}

/**
 * Send a notification when a task is completed.
 */
export async function sendTaskCompletedNotification(task) {
    const title = '🎉 Task Completed!';
    const body = `Great job! "${task.title}" is done.`;

    if (isNative) {
        await LocalNotifications.schedule({
            notifications: [{
                title,
                body,
                id: Date.now(),
                schedule: { at: new Date(Date.now() + 500) },
                sound: 'default',
                smallIcon: 'ic_stat_icon_config_sample',
                iconColor: '#10b981'
            }]
        });
    } else {
        showToast({ title, body, icon: '🎉', color: '#10b981' });
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body });
        }
    }
}

/**
 * Send a demo notification right now (for testing).
 */
export async function sendDemoNotification() {
    const title = '🔔 Task Reminder';
    const body = 'This is a demo notification from your Task Reminder app!';

    if (isNative) {
        await LocalNotifications.schedule({
            notifications: [{
                title,
                body,
                id: Date.now(),
                schedule: { at: new Date(Date.now() + 1000) },
                sound: 'default',
                smallIcon: 'ic_stat_icon_config_sample',
                iconColor: '#6366f1'
            }]
        });
    } else {
        showToast({ title, body, icon: '🔔', color: '#6366f1' });
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification(title, { body });
        }
    }
}
