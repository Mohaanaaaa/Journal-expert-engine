import React from 'react';
import { BookOpen, Target, Eye, Award, Users, Globe } from 'lucide-react';

const AboutUs = () => {
  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-purple-800 mb-8">About Us</h1>
        
        {/* Introduction */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <BookOpen className="w-8 h-8 text-purple-600 mr-4" />
            <h2 className="text-2xl font-semibold text-gray-800">Our Journal</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>International Journal of Jnana Shakti Academic</strong> is a prestigious double blind peer reviewed 
            refereed monthly journal that serves as a platform for disseminating high-quality research across various 
            academic disciplines. Established with the vision of fostering academic excellence and promoting scholarly 
            discourse, our journal has become a trusted source of knowledge for researchers, academicians, and 
            practitioners worldwide.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Our commitment to academic integrity, rigorous peer review process, and timely publication has earned us 
            recognition in the academic community. We strive to bridge the gap between theoretical research and 
            practical applications, ensuring that published work contributes meaningfully to the advancement of knowledge.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-purple-50 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <Target className="w-6 h-6 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold text-purple-800">Our Mission</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To provide a premier platform for researchers and academicians to publish original, high-quality research 
              that contributes to the advancement of knowledge in management, social sciences, economics, education, 
              and interdisciplinary studies.
            </p>
          </div>
          
          <div className="bg-purple-50 p-6 rounded-lg">
            <div className="flex items-center mb-4">
              <Eye className="w-6 h-6 text-purple-600 mr-3" />
              <h3 className="text-xl font-semibold text-purple-800">Our Vision</h3>
            </div>
            <p className="text-gray-700 leading-relaxed">
              To become a globally recognized journal that sets the standard for academic excellence, fostering 
              innovation and critical thinking while promoting ethical research practices and scholarly collaboration 
              across diverse academic communities.
            </p>
          </div>
        </div>

        {/* Key Features */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Award className="w-8 h-8 text-purple-600 mr-4" />
            <h2 className="text-2xl font-semibold text-gray-800">Key Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Double Blind Peer Review</h4>
              <p className="text-sm text-gray-600">Rigorous review process ensuring quality and objectivity</p>
            </div>
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Monthly Publication</h4>
              <p className="text-sm text-gray-600">Regular publication schedule for timely dissemination</p>
            </div>
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Open Access</h4>
              <p className="text-sm text-gray-600">Free access to published research for global readership</p>
            </div>
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">International Scope</h4>
              <p className="text-sm text-gray-600">Global reach with diverse international contributors</p>
            </div>
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Interdisciplinary Focus</h4>
              <p className="text-sm text-gray-600">Covering multiple academic disciplines and fields</p>
            </div>
            <div className="border border-gray-200 p-4 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Digital Archive</h4>
              <p className="text-sm text-gray-600">Comprehensive digital repository of all publications</p>
            </div>
          </div>
        </div>

        {/* Editorial Standards */}
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Users className="w-8 h-8 text-purple-600 mr-4" />
            <h2 className="text-2xl font-semibold text-gray-800">Editorial Standards</h2>
          </div>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-gray-700 leading-relaxed mb-4">
              Our editorial standards are built on the foundation of academic integrity, originality, and scholarly excellence. 
              We maintain strict guidelines for:
            </p>
            <ul className="list-disc list-inside text-gray-700 space-y-2">
              <li>Originality and plagiarism detection</li>
              <li>Methodological rigor and research ethics</li>
              <li>Clear and coherent presentation of findings</li>
              <li>Proper citation and referencing standards</li>
              <li>Relevance and contribution to the field</li>
              <li>Statistical accuracy and data integrity</li>
            </ul>
          </div>
        </div>

        {/* Global Reach */}
        <div>
          <div className="flex items-center mb-6">
            <Globe className="w-8 h-8 text-purple-600 mr-4" />
            <h2 className="text-2xl font-semibold text-gray-800">Global Reach</h2>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Our journal has established a strong international presence with contributors and readers from across the globe. 
            We are committed to promoting cross-cultural academic exchange and fostering international collaboration in research.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="bg-purple-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-800">50+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-800">500+</div>
              <div className="text-sm text-gray-600">Authors</div>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-800">1000+</div>
              <div className="text-sm text-gray-600">Articles</div>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <div className="text-2xl font-bold text-purple-800">10K+</div>
              <div className="text-sm text-gray-600">Readers</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};

export default AboutUs;