import React, { useState, useEffect } from 'react';
import { AlertCircle, X } from 'lucide-react';

const AnnouncementBanner = () => {
  const [announcement, setAnnouncement] = useState(null);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Get announcement from localStorage
    const storedAnnouncement = localStorage.getItem('currentAnnouncement');
    if (storedAnnouncement) {
      try {
        const announcementData = JSON.parse(storedAnnouncement);
        // Check if announcement is still active
        if (announcementData.isActive && announcementData.message.trim()) {
          setAnnouncement(announcementData);
        }
      } catch (error) {
        console.error('Error parsing announcement:', error);
      }
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
  };

  // Don't render if no announcement or not visible
  if (!announcement || !isVisible) {
    return null;
  }

  const getTypeColor = (type) => {
    switch (type) {
      case 'info':
        return 'bg-blue-100 border-blue-500 text-blue-800';
      case 'warning':
        return 'bg-yellow-100 border-yellow-500 text-yellow-800';
      case 'success':
        return 'bg-green-100 border-green-500 text-green-800';
      case 'error':
        return 'bg-red-100 border-red-500 text-red-800';
      default:
        return 'bg-yellow-100 border-yellow-500 text-yellow-800';
    }
  };

  const getIcon = (type) => {
    return <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 mr-2 flex-shrink-0" />;
  };

  return (
    <div className={`border-l-4 p-3 sm:p-4 mx-2 sm:mx-4 mt-4 rounded-r-md relative ${getTypeColor(announcement.type)}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start">
          {getIcon(announcement.type)}
          <div>
            <p className="font-medium text-sm sm:text-base mb-1">
              {announcement.title || 'Important Announcement:'}
            </p>
            <p className="text-sm sm:text-base">
              {announcement.message}
            </p>
            {announcement.showDate && (
              <p className="text-xs mt-1 opacity-75">
                Posted: {new Date(announcement.createdAt).toLocaleDateString()}
              </p>
            )}
          </div>
        </div>
        <button
          onClick={handleClose}
          className="ml-4 p-1 hover:bg-black hover:bg-opacity-10 rounded-full transition-colors"
          aria-label="Close announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default AnnouncementBanner;