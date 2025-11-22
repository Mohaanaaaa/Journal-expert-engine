import React from 'react';
import { User, Mail, Award } from 'lucide-react';

const EditorialBoard = () => {
  const [editorialMembers, setEditorialMembers] = React.useState([]);
  const [loading, setLoading] = React.useState(true);

  // Get editorial board members from localStorage
  const getEditorialMembers = () => {
    try {
      const stored = localStorage.getItem('editorialMembers');
      if (stored) {
        setEditorialMembers(JSON.parse(stored));
      } else {
        // Default members if none exist
        const defaultMembers = [
          {
            id: '1',
            name: 'Dr. Sarah Johnson',
            title: 'Editor-in-Chief',
            affiliation: 'Harvard Business School, USA',
            specialization: 'Strategic Management, Organizational Behavior',
            email: 'sarah.johnson@hbs.edu',
            experience: '15+ years in academic research and publishing'
          },
          {
            id: '2',
            name: 'Prof. Michael Chen',
            title: 'Associate Editor',
            affiliation: 'Stanford University, USA',
            specialization: 'Economics, Financial Markets',
            email: 'm.chen@stanford.edu',
            experience: '12+ years in academic research'
          },
          {
            id: '3',
            name: 'Dr. Priya Sharma',
            title: 'Associate Editor',
            affiliation: 'Indian Institute of Management, India',
            specialization: 'Human Resource Management, Leadership',
            email: 'priya.sharma@iim.ac.in',
            experience: '10+ years in academic research'
          },
          {
            id: '4',
            name: 'Prof. James Wilson',
            title: 'Associate Editor',
            affiliation: 'Oxford University, UK',
            specialization: 'Social Sciences, Public Policy',
            email: 'james.wilson@ox.ac.uk',
            experience: '14+ years in academic research'
          },
          {
            id: '5',
            name: 'Dr. Maria Rodriguez',
            title: 'Editorial Board Member',
            affiliation: 'Universidad de Barcelona, Spain',
            specialization: 'International Business, Marketing',
            email: 'maria.rodriguez@ub.edu',
            experience: '8+ years in academic research'
          },
          {
            id: '6',
            name: 'Prof. Ahmed Hassan',
            title: 'Editorial Board Member',
            affiliation: 'American University of Cairo, Egypt',
            specialization: 'Educational Psychology, Research Methods',
            email: 'ahmed.hassan@aucegypt.edu',
            experience: '11+ years in academic research'
          }
        ];
        localStorage.setItem('editorialMembers', JSON.stringify(defaultMembers));
        setEditorialMembers(defaultMembers);
      }
    } catch (error) {
      console.error('Error loading editorial members:', error);
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    getEditorialMembers();
  }, []);

  if (loading) {
    return (
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading editorial board...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-purple-800 mb-8">Editorial Board</h1>
        
        {/* Introduction */}
        <div className="mb-12">
          <p className="text-gray-700 leading-relaxed mb-6">
            Our Editorial Board comprises distinguished scholars and experts from leading institutions worldwide. 
            They bring diverse expertise and international perspectives to ensure the highest standards of 
            academic excellence and scholarly integrity in our publication process.
          </p>
        </div>

        {/* All Editorial Board Members */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Award className="w-8 h-8 text-purple-600 mr-4" />
            <h2 className="text-2xl font-semibold text-gray-800">Editorial Board Members</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {editorialMembers.map((member) => (
              <div key={member.id} className="bg-white border border-gray-200 p-6 rounded-lg hover:shadow-md transition-shadow">
                <div className="flex items-start space-x-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                    member.title === 'Editor-in-Chief' ? 'bg-purple-200' : 
                    member.title.includes('Associate') ? 'bg-blue-100' : 'bg-gray-100'
                  }`}>
                    <User className={`w-6 h-6 ${
                      member.title === 'Editor-in-Chief' ? 'text-purple-600' : 
                      member.title.includes('Associate') ? 'text-blue-600' : 'text-gray-600'
                    }`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{member.name}</h3>
                    <p className={`font-medium mb-2 ${
                      member.title === 'Editor-in-Chief' ? 'text-purple-700' : 
                      member.title.includes('Associate') ? 'text-blue-700' : 'text-gray-700'
                    }`}>
                      {member.title}
                    </p>
                    <p className="text-gray-700 text-sm mb-2">{member.affiliation}</p>
                    <p className="text-gray-600 text-sm mb-2">
                      <strong>Specialization:</strong> {member.specialization}
                    </p>
                    {member.experience && (
                      <p className="text-gray-600 text-sm mb-2">
                        <strong>Experience:</strong> {member.experience}
                      </p>
                    )}
                    <div className="flex items-center text-gray-600 text-sm">
                      <Mail className="w-3 h-3 mr-1" />
                      <a href={`mailto:${member.email}`} className="text-purple-600 hover:text-purple-700">
                        {member.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call for Board Members */}
        <div className="bg-purple-50 p-6 rounded-lg border border-purple-200">
          <h3 className="text-lg font-semibold text-purple-800 mb-3">Join Our Editorial Board</h3>
          <p className="text-gray-700 mb-4">
            We are always looking for distinguished scholars to join our editorial board. If you are interested 
            in contributing to our journal's mission of academic excellence, please contact us.
          </p>
          <button className="bg-purple-700 text-white px-6 py-2 rounded-md hover:bg-purple-800 transition-colors">
            Apply to Join Board
          </button>
        </div>
      </div>
    </main>
  );
};

export default EditorialBoard;