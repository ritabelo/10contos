import React from 'react';
import { Header } from '../components/layout/Header';
import { Bookmark, History, Bell, Lock, FileText, MessageSquare, ChevronRight } from 'lucide-react';

export const Profile: React.FC = () => {
  const sections = [
    {
      title: 'Articles',
      items: [
        { icon: <Bookmark size={20} className="text-primary" />, label: 'Bookmarks' },
        { icon: <History size={20} className="text-primary" />, label: 'History' },
      ],
    },
    {
      title: 'Account',
      items: [
        { icon: null, label: 'Sign In / Sign Up' },
        { icon: <Bell size={20} className="text-primary" />, label: 'Notifications' },
      ],
    },
    {
      title: 'About',
      items: [
        { icon: <Lock size={20} className="text-primary" />, label: 'Privacy Policy' },
        { icon: <FileText size={20} className="text-primary" />, label: 'Terms and Conditions' },
        { icon: <MessageSquare size={20} className="text-primary" />, label: 'Give Feedback' },
      ],
    },
  ];

  return (
    <div className="min-h-screen pb-20">
      <Header showLogo={false} />
      
      <div className="container-mobile py-6">
        <h1 className="text-2xl font-bold mb-6">Profile</h1>
        {sections.map((section, idx) => (
          <div key={idx} className="mb-8">
            <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 mb-3 px-2">
              {section.title}
            </h2>
            
            <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden">
              {section.items.map((item, itemIdx) => (
                <button
                  key={itemIdx}
                  className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-b border-gray-100 dark:border-gray-700 last:border-b-0 min-h-[56px]"
                >
                  <div className="flex items-center gap-3">
                    {item.icon && (
                      <span>{item.icon}</span>
                    )}
                    <span className="text-base">{item.label}</span>
                  </div>
                  <ChevronRight size={20} className="text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};