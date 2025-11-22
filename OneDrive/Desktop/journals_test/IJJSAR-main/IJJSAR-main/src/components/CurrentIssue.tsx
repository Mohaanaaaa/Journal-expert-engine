import React, { useState, useEffect } from 'react';
import { FileText, Calendar, Eye } from 'lucide-react';

const CurrentIssue = () => {
  const [currentIssue, setCurrentIssue] = useState(null);
  const [previousIssues, setPreviousIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadIssues();
    
    // Listen for updates from admin dashboard
    const handleStorageChange = () => {
      loadIssues();
    };
    
    window.addEventListener('storage', handleStorageChange);
    
    // Custom event for same-tab updates
    window.addEventListener('issuesUpdated', handleStorageChange);
    
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('issuesUpdated', handleStorageChange);
    };
  }, []);

  const loadIssues = () => {
    try {
      // Get current issue
      const storedCurrentIssue = localStorage.getItem('currentIssue');
      if (storedCurrentIssue) {
        setCurrentIssue(JSON.parse(storedCurrentIssue));
      } else {
        // Default current issue
        const defaultCurrent = {
          id: '1',
          volume: 1,
          issue: 1,
          month: 'January',
          year: 2025,
          title: 'International Journal of Jnana Shakti Academic',
          coverImage: null,
          description: 'Latest research in management and social sciences',
          articleCount: 8
        };
        localStorage.setItem('currentIssue', JSON.stringify(defaultCurrent));
        setCurrentIssue(defaultCurrent);
      }

      // Get previous issues
      const storedPreviousIssues = localStorage.getItem('previousIssues');
      if (storedPreviousIssues) {
        setPreviousIssues(JSON.parse(storedPreviousIssues));
      } else {
        // Default previous issues
        const defaultPrevious = [
          {
            id: '2',
            volume: 1,
            issue: 2,
            month: 'December',
            year: 2024,
            title: 'International Journal of Jnana Shakti Academic',
            articleCount: 6
          },
          {
            id: '3',
            volume: 1,
            issue: 1,
            month: 'November',
            year: 2024,
            title: 'International Journal of Jnana Shakti Academic',
            articleCount: 7
          }
        ];
        localStorage.setItem('previousIssues', JSON.stringify(defaultPrevious));
        setPreviousIssues(defaultPrevious);
      }
    } catch (error) {
      console.error('Error loading issues:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="h-32 bg-gray-200 rounded mb-4"></div>
          <div className="h-4 bg-gray-200 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-purple-800 mb-4 sm:mb-6">Current Issue</h2>
      
      {currentIssue ? (
        <div className="text-center">
          <div className="w-20 h-28 sm:w-24 sm:h-32 bg-gradient-to-b from-purple-100 to-purple-200 rounded-lg mx-auto mb-4 flex items-center justify-center">
            <FileText className="w-10 h-10 sm:w-12 sm:h-12 text-purple-600" />
          </div>
          
          <div className="space-y-2">
            <p className="font-semibold text-gray-800 text-sm sm:text-base">{currentIssue.title}</p>
            <p className="text-sm text-gray-600">Volume {currentIssue.volume}, Issue {currentIssue.issue}</p>
            <p className="text-sm text-gray-600 flex items-center justify-center">
              <Calendar className="w-4 h-4 mr-1" />
              {currentIssue.month} {currentIssue.year}
            </p>
            {currentIssue.articleCount && (
              <p className="text-xs text-gray-500">{currentIssue.articleCount} articles</p>
            )}
            {currentIssue.description && (
              <p className="text-xs text-gray-500 mt-2">{currentIssue.description}</p>
            )}
          </div>

          <button className="mt-4 bg-purple-600 text-white px-4 py-2 rounded-md hover:bg-purple-700 transition-colors text-sm flex items-center mx-auto">
            <Eye className="w-4 h-4 mr-2" />
            View Issue
          </button>
        </div>
      ) : (
        <div className="text-center text-gray-500">
          <FileText className="w-12 h-12 mx-auto mb-2 text-gray-300" />
          <p>No current issue available</p>
        </div>
      )}

      <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t">
        <h3 className="text-base sm:text-lg font-semibold text-purple-800 mb-3 sm:mb-4">Previous Issues</h3>
        
        {previousIssues.length > 0 ? (
          <div className="space-y-2">
            {previousIssues.slice(0, 3).map((issue) => (
              <div key={issue.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                <div>
                  <p className="text-sm font-medium text-gray-800">
                    Vol. {issue.volume}, Issue {issue.issue}
                  </p>
                  <p className="text-xs text-gray-500">{issue.month} {issue.year}</p>
                  {issue.articleCount && (
                    <p className="text-xs text-gray-400">{issue.articleCount} articles</p>
                  )}
                </div>
                <button className="text-purple-600 hover:text-purple-700 text-xs">
                  <Eye className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-gray-500">No previous issues available</p>
        )}
        
        <a href="/archives" className="text-purple-600 hover:text-purple-700 text-sm sm:text-base font-medium block mt-4">
          View All Archives →
        </a>
      </div>
    </div>
  );
};

export default CurrentIssue;