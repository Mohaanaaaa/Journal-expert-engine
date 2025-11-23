import React, { useState } from 'react';
import { Upload, FileText, CheckCircle, User, Mail, Phone, Building, Loader, AlertTriangle } from 'lucide-react';
// Assume your Supabase client is correctly initialized and exported from this path
import { supabase } from '../lib/supabase'; 

// --- TYPE DEFINITIONS ---
type FormData = {
  correspondingAuthor: string;
  email: string;
  phone: string;
  affiliation: string;
  coAuthors: string;
  title: string;
  abstract: string;
  keywords: string;
  category: string;
  manuscript: File | null;
  coverLetter: File | null;
  originalWork: boolean;
  ethicsApproval: boolean;
  conflictOfInterest: boolean;
  agreement: boolean;
};

const SubmitPaper = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [manuscriptId, setManuscriptId] = useState<string>('');

  const [formData, setFormData] = useState<FormData>({
    correspondingAuthor: '', email: '', phone: '', affiliation: '', coAuthors: '', 
    title: '', abstract: '', keywords: '', category: '', 
    manuscript: null, coverLetter: null,
    originalWork: false, ethicsApproval: false, conflictOfInterest: false, agreement: false
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type, checked } = e.target as HTMLInputElement;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, files } = e.target;
    if (files && files[0]) {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    }
  };

  /**
   * Uploads a file to Supabase Storage and returns the path.
   */
  const uploadFile = async (file: File, folder: string, id: string) => {
    // Generate a clean file name
    const fileExtension = file.name.split('.').pop();
    const fileName = `${id}_${folder}.${fileExtension}`;
    const filePath = `${folder}/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('manuscripts') // Must match your Supabase Storage bucket name
      .upload(filePath, file);

    if (uploadError) {
      throw new Error(`File upload failed for ${folder}: ${uploadError.message}`);
    }

    return filePath;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // 1. Setup ID
      const newManuscriptId = `MS${String(Date.now()).slice(-6)}`;
      setManuscriptId(newManuscriptId);

      // 2. Upload Files
      let manuscriptPath = '';
      let coverLetterPath = null;

      if (formData.manuscript) {
        manuscriptPath = await uploadFile(formData.manuscript, 'manuscripts', newManuscriptId);
      } else {
        throw new Error("Manuscript file is missing.");
      }

      if (formData.coverLetter) {
        coverLetterPath = await uploadFile(formData.coverLetter, 'cover_letters', newManuscriptId);
      }

      // 3. Insert Data into Supabase Table
      const submissionData = {
        manuscript_id: newManuscriptId,
        corresponding_author: formData.correspondingAuthor,
        email: formData.email,
        phone: formData.phone || null,
        affiliation: formData.affiliation,
        co_authors: formData.coAuthors || null,
        title: formData.title,
        abstract: formData.abstract,
        keywords: formData.keywords,
        category: formData.category,
        manuscript_path: manuscriptPath,
        cover_letter_path: coverLetterPath,
        status: 'Under Review',
        // Store declarations as a JSON object (if your DB column type is 'jsonb')
        declarations: {
          originalWork: formData.originalWork,
          ethicsApproval: formData.ethicsApproval,
          conflictOfInterest: formData.conflictOfInterest,
          agreement: formData.agreement,
        }
      };

      const { error: dbError } = await supabase
        .from('submissions') // Your table name in Supabase
        .insert([submissionData]);

      if (dbError) {
        throw new Error(`Database insert failed: ${dbError.message}`);
      }
      
      // 4. Success and Cleanup
      setIsSubmitted(true);
      setTimeout(() => {
        setIsSubmitted(false);
        setFormData({
          correspondingAuthor: '', email: '', phone: '', affiliation: '', coAuthors: '', title: '', abstract: '',
          keywords: '', category: '', manuscript: null, coverLetter: null, originalWork: false, ethicsApproval: false,
          conflictOfInterest: false, agreement: false
        });
        setCurrentStep(1);
      }, 3000);

    } catch (err: any) {
      console.error('Submission Error:', err.message);
      setError(err.message || "An unknown error occurred during submission.");
      // In a real app, you might add logic here to delete the file if the DB insert failed.
    } finally {
      setIsSubmitting(false);
    }
  };

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const isStepValid = () => {
    switch (currentStep) {
      case 1:
        return formData.correspondingAuthor && formData.email && formData.affiliation;
      case 2:
        return formData.title && formData.abstract && formData.keywords && formData.category;
      case 3:
        return !!formData.manuscript;
      case 4:
        return formData.originalWork && formData.ethicsApproval && formData.conflictOfInterest && formData.agreement;
      default:
        return false;
    }
  };

  if (isSubmitted) {
    return (
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Paper Submitted Successfully!</h1>
          <p className="text-gray-600 mb-2">
            Your manuscript ID is: **{manuscriptId}**.
          </p>
          <p className="text-gray-600 mb-6">
            You will receive a confirmation email shortly.
          </p>
          <div className="animate-pulse text-sm text-gray-500">
            Redirecting back to form in a few seconds...
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="bg-white rounded-lg shadow-md p-8">
        <h1 className="text-3xl font-bold text-purple-800 mb-8">Submit Your Paper</h1>

        {/* Error Display */}
        {error && (
          <div className="p-4 mb-6 bg-red-100 border-l-4 border-red-500 text-red-700 rounded-md flex items-center">
            <AlertTriangle className="w-5 h-5 mr-3 flex-shrink-0" />
            <p className="font-medium">Submission Failed: {error}</p>
          </div>
        )}
        
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((step) => (
              <div key={step} className="flex items-center">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                  step <= currentStep ? 'bg-purple-600 text-white' : 'bg-gray-200 text-gray-600'
                }`}>
                  {step}
                </div>
                {step < 4 && (
                  <div className={`w-16 h-1 mx-2 ${
                    step < currentStep ? 'bg-purple-600' : 'bg-gray-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between mt-2 text-sm text-gray-600">
            <span>Author Info</span>
            <span>Manuscript</span>
            <span>Files</span>
            <span>Review</span>
          </div>
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Author Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Author Information</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Corresponding Author *</label>
                  <div className="relative">
                    <User className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input type="text" name="correspondingAuthor" value={formData.correspondingAuthor} onChange={handleInputChange} required className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="Dr. John Smith"/>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                  <div className="relative">
                    <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} required className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="john.smith@university.edu"/>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="+1 (555) 123-4567"/>
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Affiliation *</label>
                  <div className="relative">
                    <Building className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                    <input type="text" name="affiliation" value={formData.affiliation} onChange={handleInputChange} required className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="University Name, Department"/>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Co-Authors (if any)</label>
                <textarea name="coAuthors" value={formData.coAuthors} onChange={handleInputChange} rows={3} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="List co-authors with their affiliations..."/>
              </div>
            </div>
          )}

          {/* Step 2: Manuscript Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Manuscript Details</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Paper Title *</label>
                <input type="text" name="title" value={formData.title} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="Enter your paper title"/>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Abstract *</label>
                <textarea name="abstract" value={formData.abstract} onChange={handleInputChange} required rows={6} className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="Provide a comprehensive abstract of your research..."/>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Keywords *</label>
                  <input type="text" name="keywords" value={formData.keywords} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent" placeholder="keyword1, keyword2, keyword3"/>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                  <select name="category" value={formData.category} onChange={handleInputChange} required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-transparent">
                    <option value="">Select Category</option>
                    <option value="Management">Management</option>
                    <option value="Economics">Economics</option>
                    <option value="Education">Education</option>
                    <option value="Social Sciences">Social Sciences</option>
                    <option value="Technology">Technology</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: File Upload */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">File Upload</h2>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Manuscript File * (PDF, DOC, DOCX)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <input type="file" name="manuscript" onChange={handleFileChange} accept=".pdf,.doc,.docx" required className="hidden" id="manuscript-upload"/>
                  <label htmlFor="manuscript-upload" className="cursor-pointer">
                    <span className="text-purple-600 hover:text-purple-700 font-medium">Click to upload manuscript</span>
                    <p className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX up to 10MB</p>
                  </label>
                  {formData.manuscript && (
                    <p className="text-green-600 text-sm mt-2">
                      ✓ {formData.manuscript.name}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter (Optional)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <FileText className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <input type="file" name="coverLetter" onChange={handleFileChange} accept=".pdf,.doc,.docx" className="hidden" id="cover-letter-upload"/>
                  <label htmlFor="cover-letter-upload" className="cursor-pointer">
                    <span className="text-purple-600 hover:text-purple-700 font-medium">Click to upload cover letter</span>
                    <p className="text-gray-500 text-sm mt-1">PDF, DOC, DOCX up to 5MB</p>
                  </label>
                  {formData.coverLetter && (
                    <p className="text-green-600 text-sm mt-2">
                      ✓ {formData.coverLetter.name}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Author Declarations */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Author Declarations</h2>
              
              <div className="space-y-4">
                <div className="flex items-start">
                  <input type="checkbox" name="originalWork" checked={formData.originalWork} onChange={handleInputChange} required className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"/>
                  <label className="ml-3 text-sm text-gray-700">I confirm that this work is original and has not been published elsewhere nor is it currently under consideration for publication elsewhere.</label>
                </div>

                <div className="flex items-start">
                  <input type="checkbox" name="ethicsApproval" checked={formData.ethicsApproval} onChange={handleInputChange} required className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"/>
                  <label className="ml-3 text-sm text-gray-700">I confirm that appropriate ethics approval has been obtained for this research (if applicable).</label>
                </div>

                <div className="flex items-start">
                  <input type="checkbox" name="conflictOfInterest" checked={formData.conflictOfInterest} onChange={handleInputChange} required className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"/>
                  <label className="ml-3 text-sm text-gray-700">I have disclosed any potential conflicts of interest related to this research.</label>
                </div>

                <div className="flex items-start">
                  <input type="checkbox" name="agreement" checked={formData.agreement} onChange={handleInputChange} required className="mt-1 h-4 w-4 text-purple-600 focus:ring-purple-500 border-gray-300 rounded"/>
                  <label className="ml-3 text-sm text-gray-700">I agree to the journal's terms and conditions and peer review process.</label>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8">
            <button
              type="button"
              onClick={prevStep}
              disabled={currentStep === 1 || isSubmitting}
              className={`px-6 py-2 rounded-md font-medium ${
                currentStep === 1 || isSubmitting
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gray-300 text-gray-700 hover:bg-gray-400'
              }`}
            >
              Previous
            </button>
            
            {currentStep < 4 ? (
              <button
                type="button"
                onClick={nextStep}
                disabled={!isStepValid() || isSubmitting}
                className={`px-6 py-2 rounded-md font-medium ${
                  isStepValid() && !isSubmitting
                    ? 'bg-purple-600 text-white hover:bg-purple-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                Next
              </button>
            ) : (
              <button
                type="submit"
                disabled={!isStepValid() || isSubmitting}
                className={`px-6 py-2 rounded-md font-medium flex items-center justify-center ${
                  isStepValid() && !isSubmitting
                    ? 'bg-green-600 text-white hover:bg-green-700'
                    : 'bg-gray-200 text-gray-400 cursor-not-allowed'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader className="w-5 h-5 mr-2 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  'Submit Paper'
                )}
              </button>
            )}
          </div>
        </form>
      </div>
    </main>
  );
};

export default SubmitPaper;