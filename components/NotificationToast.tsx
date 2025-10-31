
import React, { useEffect, useState } from 'react';
import type { Notification } from '../types';

interface NotificationToastProps {
    notification: Notification;
}

const NotificationToast: React.FC<NotificationToastProps> = ({ notification }) => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        if (notification) {
            setVisible(true);
            const timer = setTimeout(() => {
                setVisible(false);
            }, 2700); // slightly less than the parent timeout to allow for fade out
            return () => clearTimeout(timer);
        }
    }, [notification]);

    if (!notification) return null;

    const baseClasses = "fixed bottom-5 right-5 p-4 rounded-lg shadow-lg text-white transition-opacity duration-300 flex items-center space-x-3";
    const typeClasses = notification.type === 'success'
        ? 'bg-green-500'
        : 'bg-red-500';
    const visibilityClasses = visible ? 'opacity-100' : 'opacity-0';

    const SuccessIcon = () => (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );

    const ErrorIcon = () => (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
    );

    return (
        <div className={`${baseClasses} ${typeClasses} ${visibilityClasses}`}>
             {notification.type === 'success' ? <SuccessIcon /> : <ErrorIcon />}
            <span>{notification.message}</span>
        </div>
    );
};

export default NotificationToast;
