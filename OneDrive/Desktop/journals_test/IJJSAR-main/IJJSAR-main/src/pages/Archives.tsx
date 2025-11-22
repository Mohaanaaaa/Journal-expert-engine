import React, { useState } from 'react';
import { Calendar, FileText, Download, Search, Filter } from 'lucide-react';

const Archives = () => {
  const [selectedYear, setSelectedYear] = useState('2024');
  const [searchTerm, setSearchTerm] = useState('');
  const [archiveData, setArchiveData] = useState({});
  const [loading, setLoading] = useState(true);

  // Fetch archive data from localStorage
  const fetchArchiveData = () => {
    try {
      const stored = localStorage.getItem('archiveIssues');
      if (stored) {
        const issues = JSON.parse(stored);
        // Group issues by year
        const groupedData = {};
        issues.forEach(issue => {
          const year = issue.year.toString();
          if (!groupedData[year]) {
            groupedData[year] = [];
          }
          groupedData[year].push(issue);
        });
        setArchiveData(groupedData);
      } else {
        // Default data if none exists
        setArchiveData({
          '2024': [
            {
              id: '1',
              volume: 1,
              issue: 1,
              month: 'January',
              year: 2024,
              articles: [
                {
                  id: '1',
                  title: "Innovation Management in the Digital Age",
                  authors: "Dr. Sarah Johnson, Dr. Michael Chen",
                  pages: "1-20",
                  doi: "10.1234/ijjsa.2024.1.1.001"
                },
                {
                  id: '2',
                  title: "Sustainable Business Practices in Modern Organizations",
                  authors: "Prof. James Wilson, Dr. Maria Rodriguez",
                  pages: "21-35",
                  doi: "10.1234/ijjsa.2024.1.1.002"
                }
              ]
            }
          ]
        });
      }
    } catch (error) {
      console.error('Error fetching archive data:', error);
      setArchiveData({});
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    fetchArchiveData();
  }, []);

  const years = Object.keys(archiveData).sort((a, b) => b.localeCompare(a));
  const currentYearData = archiveData[selectedYear] || [];

  const filteredData = currentYearData.filter(issue =>
    issue.articles && issue.articles.some(article =>
      article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      article.authors.toLowerCase().includes(searchTerm.toLowerCase())
    )
  );

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading archives...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-purple-800 mb-8">Archives</h1>
        
        {/* Search and Filter Section */}
        <div className="mb-8 bg-gray-50 p-6 rounded-lg">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search articles by title or author..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-600" />
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                {years.map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-800">
              {Object.keys(archiveData).length}
            </div>
            <div className="text-sm text-gray-600">Years Published</div>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-800">
              {Object.values(archiveData).flat().length}
            </div>
            <div className="text-sm text-gray-600">Total Issues</div>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-800">
              {Object.values(archiveData).flat().reduce((total, issue) => total + (issue.articles?.length || 0), 0)}
            </div>
            <div className="text-sm text-gray-600">Total Articles</div>
          </div>
          <div className="bg-purple-100 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-800">
              {currentYearData.length}
            </div>
            <div className="text-sm text-gray-600">Issues in {selectedYear}</div>
          </div>
        </div>

        {/* Archive Content */}
        <div className="space-y-8">
          {filteredData.length > 0 ? (
            filteredData.map((issue, issueIndex) => (
              <div key={issue.id || issueIndex} className="border border-gray-200 rounded-lg overflow-hidden">
                {/* Issue Header */}
                <div className="bg-purple-50 p-6 border-b border-gray-200">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-16 h-20 bg-purple-200 rounded-lg flex items-center justify-center">
                        <FileText className="w-8 h-8 text-purple-600" />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-gray-800">
                          Volume {issue.volume}, Issue {issue.issue}
                        </h2>
                        <div className="flex items-center text-gray-600 mt-1">
                          <Calendar className="w-4 h-4 mr-2" />
                          <span>{issue.month} {issue.year}</span>
                        </div>
                      </div>
                    </div>
                    <button className="bg-purple-700 text-white px-4 py-2 rounded-md hover:bg-purple-800 transition-colors flex items-center">
                      <Download className="w-4 h-4 mr-2" />
                      Download Issue
                    </button>
                  </div>
                </div>

                {/* Articles List */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-800 mb-4">Articles in this Issue</h3>
                  <div className="space-y-4">
                    {(issue.articles || []).map((article, articleIndex) => (
                      <div key={article.id || articleIndex} className="border-l-4 border-purple-200 pl-4 py-2">
                        <h4 className="font-semibold text-gray-800 mb-2">{article.title}</h4>
                        <p className="text-gray-600 text-sm mb-1">
                          <strong>Authors:</strong> {article.authors}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="text-gray-500 text-sm">
                            <span className="mr-4">Pages: {article.pages}</span>
                            <span>DOI: {article.doi}</span>
                          </div>
                          <div className="flex space-x-2">
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                              View Abstract
                            </button>
                            <button className="text-purple-600 hover:text-purple-700 text-sm font-medium flex items-center">
                              <Download className="w-3 h-3 mr-1" />
                              PDF
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-12">
              <FileText className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">No articles found</h3>
              <p className="text-gray-500">Try adjusting your search terms or selected year.</p>
            </div>
          )}
        </div>

        {/* Browse All Years */}
        <div className="mt-12 bg-gray-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Browse by Year</h3>
          <div className="flex flex-wrap gap-2">
            {years.map(year => (
              <button
                key={year}
                onClick={() => setSelectedYear(year)}
                className={`px-4 py-2 rounded-md transition-colors ${
                  selectedYear === year
                    ? 'bg-purple-700 text-white'
                    : 'bg-white text-gray-700 hover:bg-purple-100 border border-gray-300'
                }`}
              >
                {year} ({archiveData[year].length} issues)
              </button>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Archives;