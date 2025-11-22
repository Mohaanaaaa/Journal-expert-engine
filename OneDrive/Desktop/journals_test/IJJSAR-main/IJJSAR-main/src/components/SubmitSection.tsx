import React from 'react';
import { FileText, Phone, MessageCircle } from 'lucide-react';

const SubmitSection = () => {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 sm:p-6">
      <h2 className="text-lg sm:text-xl font-bold text-purple-800 mb-4 sm:mb-6">Submit Your Journal</h2>
      
      <button className="w-full bg-purple-800 text-white py-2 sm:py-3 px-4 rounded-md hover:bg-purple-900 transition-colors font-medium mb-4 sm:mb-6 text-sm sm:text-base">
        Submit Journal Form
      </button>

      <div className="border-t pt-4 sm:pt-6">
        <h3 className="text-base sm:text-lg font-semibold text-gray-800 mb-3 sm:mb-4">Contact Us</h3>
        <div className="space-y-3 text-sm text-gray-600">
          <div className="flex items-center">
            <Phone className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
            <span className="break-all">Contact Mobile: 9986881177, 7204682715</span>
          </div>
          <div className="flex items-center">
            <MessageCircle className="w-4 h-4 mr-2 text-gray-500 flex-shrink-0" />
            <span>Whatsapp: 9500259177</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubmitSection;