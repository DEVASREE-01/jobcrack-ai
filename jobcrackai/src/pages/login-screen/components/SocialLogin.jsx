import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import Icon from '../../../components/AppIcon';

const SocialLogin = () => {
  const navigate = useNavigate();
  const [loadingProvider, setLoadingProvider] = useState(null);

  const handleSocialLogin = async (provider) => {
    setLoadingProvider(provider);
    
    // Simulate social login process
    setTimeout(() => {
      navigate('/dashboard');
      setLoadingProvider(null);
    }, 2000);
  };

  const socialProviders = [
    {
      id: 'google',
      name: 'Google',
      icon: 'Chrome',
      bgColor: 'bg-white hover:bg-gray-50',
      textColor: 'text-gray-700',
      borderColor: 'border-gray-300'
    },
    {
      id: 'linkedin',
      name: 'LinkedIn',
      icon: 'Linkedin',
      bgColor: 'bg-blue-600 hover:bg-blue-700',
      textColor: 'text-white',
      borderColor: 'border-blue-600'
    }
  ];

  return (
    <div className="w-full max-w-md space-y-4">
      {/* Divider */}
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-background text-muted-foreground">
            Or continue with
          </span>
        </div>
      </div>

      {/* Social Login Buttons */}
      <div className="space-y-3">
        {socialProviders.map((provider) => (
          <button
            key={provider.id}
            onClick={() => handleSocialLogin(provider.id)}
            disabled={loadingProvider !== null}
            className={`
              w-full flex items-center justify-center space-x-3 px-4 py-3 rounded-lg border transition-micro hover-scale
              ${provider.bgColor} ${provider.textColor} ${provider.borderColor}
              ${loadingProvider === provider.id ? 'opacity-75 cursor-not-allowed' : ''}
              ${loadingProvider && loadingProvider !== provider.id ? 'opacity-50 cursor-not-allowed' : ''}
            `}
          >
            {loadingProvider === provider.id ? (
              <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <Icon name={provider.icon} size={20} />
            )}
            <span className="font-medium">
              {loadingProvider === provider.id 
                ? `Connecting to ${provider.name}...` 
                : `Continue with ${provider.name}`
              }
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default SocialLogin;