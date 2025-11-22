import React from 'react';
import { User, Users } from 'lucide-react';

const AboutSection = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-purple-800 mb-4 sm:mb-6">About Our Journal</h2>
      
      <div className="space-y-4 text-sm text-gray-700 leading-relaxed">
        <p>
          <strong>International Journal of Jnana Shakti Academic</strong> is a double blind peer reviewed refereed 
          monthly journal that publishes empirical, conceptual and review papers of exceptional quality 
          that contribute to enrich academia. The objective of the Journal is to disseminate knowledge, 
          which ensures good practice of professional management and research.
        </p>
        
        <div className="mt-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3">Scope & Coverage</h3>
          <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
            Our journal covers diverse areas including Management, Social Sciences, Economics, Education, 
            and other interdisciplinary studies. We publish original research, review articles, and perspective 
            pieces that contribute to the advancement of knowledge in these fields.
          </p>
        </div>

        <div className="mt-6">
          <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-4">Editorial Leadership</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
            <div className="flex items-center space-x-2 sm:space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Dr. Sarah Johnson</p>
                <p className="text-sm text-gray-600">Editor-in-Chief</p>
              </div>
            </div>
            <div className="flex items-center space-x-2 sm:space-x-3 p-3 bg-purple-50 rounded-lg">
              <div className="w-10 h-10 bg-purple-200 rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="font-medium text-gray-800">Prof. Michael Chen</p>
                <p className="text-sm text-gray-600">Associate Editor</p>
              </div>
            </div>
          </div>
          
          <div className="mt-4">
            <a href="#" className="text-purple-600 hover:text-purple-700 text-sm sm:text-base font-medium">
              View Full Editorial Board →
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;