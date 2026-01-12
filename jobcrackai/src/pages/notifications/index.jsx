import React from 'react';
import Icon from '../../components/AppIcon';

const NotificationsPage = () => {
  const items = [
    { id: 1, title: 'AI Session booked', body: 'Your AI interview session has been scheduled. Arrive 5 minutes early.', ts: 'Just now' },
    { id: 2, title: 'New question set available', body: 'We added 50+ new Java questions to practice.', ts: '1h ago' },
    { id: 3, title: 'Feedback summary ready', body: 'Your last mock session summary is available in Previous Responses.', ts: 'Yesterday' },
  ];
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="Bell" size={20} />
        <h2 className="text-xl font-semibold">Notifications</h2>
      </div>
      <div className="space-y-3">
        {items.map(n => (
          <div key={n.id} className="border border-border rounded-lg p-3 bg-card">
            <div className="flex items-center justify-between">
              <div className="font-medium text-foreground">{n.title}</div>
              <div className="text-xs text-muted-foreground">{n.ts}</div>
            </div>
            <div className="text-sm text-muted-foreground mt-1">{n.body}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
