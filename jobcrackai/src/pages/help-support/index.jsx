import React from 'react';
import Icon from '../../components/AppIcon';

const HelpSupportPage = () => {
  return (
    <div className="max-w-3xl mx-auto p-4 md:p-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon name="HelpCircle" size={20} />
        <h2 className="text-xl font-semibold">Help & Support</h2>
      </div>

      <div className="space-y-3">
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="font-medium">How do I enable my camera and microphone?</div>
          <p className="text-sm text-muted-foreground mt-1">Use Chrome/Edge and allow permissions when prompted. You can also click the lock icon in the address bar to manage site permissions.</p>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="font-medium">Where can I see past feedback?</div>
          <p className="text-sm text-muted-foreground mt-1">Open the Mock Interview page and check the Previous Responses panel on the right.</p>
        </div>
        <div className="border border-border rounded-lg p-4 bg-card">
          <div className="font-medium">Need more help?</div>
          <p className="text-sm text-muted-foreground mt-1">Email support@jobcrack.ai or open an issue in the project workspace.</p>
        </div>
      </div>
    </div>
  );
};

export default HelpSupportPage;
