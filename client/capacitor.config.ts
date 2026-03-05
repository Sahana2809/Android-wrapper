import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
    appId: 'com.demo.taskreminder',
    appName: 'Task Reminder',
    webDir: 'dist',
    server: {
        androidScheme: 'https'
    },
    plugins: {
        LocalNotifications: {
            smallIcon: 'ic_stat_icon_config_sample',
            iconColor: '#6366f1',
            sound: 'default'
        }
    }
};

export default config;
