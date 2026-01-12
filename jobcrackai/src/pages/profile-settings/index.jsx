import React from 'react';
import Icon from '../../components/AppIcon';

const ProfileSettings = () => {
  let user = null;
  try { user = JSON.parse(localStorage.getItem('auth_user') || 'null'); } catch {}
  const fallback = { name: 'Devasree', email: 'user@example.com', role: 'Candidate', plan: 'Free', location: '—' };
  const u = { ...fallback, ...(user || {}) };

  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="User" size={20} />
        <h2 className="text-xl font-semibold">Profile Settings</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="text-sm text-muted-foreground">Name</div>
          <div className="font-medium">{u.name}</div>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="text-sm text-muted-foreground">Email</div>
          <div className="font-medium">{u.email}</div>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="text-sm text-muted-foreground">Role</div>
          <div className="font-medium">{u.role}</div>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="text-sm text-muted-foreground">Plan</div>
          <div className="font-medium">{u.plan}</div>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="text-sm text-muted-foreground">Location</div>
          <div className="font-medium">{u.location}</div>
        </div>
      </div>

      <div className="mt-6 border border-border rounded-lg p-4 bg-card">
        <div className="text-sm text-muted-foreground mb-1">About</div>
        <p className="text-sm text-foreground">Manage your personal info for AI interview sessions. Editing can be added here later.</p>
      </div>
    </div>
  );
};

export default ProfileSettings;
