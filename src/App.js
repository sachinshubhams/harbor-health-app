import React, { useState } from 'react';
import './App.css';
import Step1PersonalInfo from './components/Step1PersonalInfo';
import Step2MedicalHistory from './components/Step2MedicalHistory';
import Step3Medications from './components/Step3Medications';
import Step4Allergies from './components/Step4Allergies';
import Step5EmergencyContact from './components/Step5EmergencyContact';
import ProgressBar from './components/ProgressBar';

function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1: Personal Information
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    phone: '',
    email: '',
    address: '',

    // Step 2: Medical History
    existingConditions: [],
    pastSurgeries: '',
    familyHistory: '',

    // Step 3: Medications
    currentMedications: [],

    // Step 4: Allergies
    allergies: [],

    // Step 5: Emergency Contact
    emergencyName: '',
    emergencyRelationship: '',
    emergencyPhone: ''
  });

  const [errors, setErrors] = useState({});
  const [notification, setNotification] = useState('');

  const totalSteps = 5;

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(''), 3000);
  };

  const validateStep = (step) => {
    const newErrors = {};

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';

      if (!formData.dateOfBirth) {
        newErrors.dateOfBirth = 'Date of birth is required';
      } else {
        const dob = new Date(formData.dateOfBirth);
        const today = new Date();
        if (dob > today) {
          newErrors.dateOfBirth = 'Date of birth must be in the past';
        }
      }

      if (!formData.gender) newErrors.gender = 'Gender is required';

      if (!formData.phone) {
        newErrors.phone = 'Phone number is required';
      } else if (!/^\d{3}-\d{3}-\d{4}$/.test(formData.phone)) {
        newErrors.phone = 'Phone must be in format: 123-456-7890';
      }

      if (!formData.email) {
        newErrors.email = 'Email is required';
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = 'Please enter a valid email address';
      }

      if (!formData.address.trim()) newErrors.address = 'Address is required';
    }

    if (step === 5) {
      if (!formData.emergencyName.trim()) newErrors.emergencyName = 'Emergency contact name is required';
      if (!formData.emergencyRelationship.trim()) newErrors.emergencyRelationship = 'Relationship is required';

      if (!formData.emergencyPhone) {
        newErrors.emergencyPhone = 'Emergency contact phone is required';
      } else if (!/^\d{3}-\d{3}-\d{4}$/.test(formData.emergencyPhone)) {
        newErrors.emergencyPhone = 'Phone must be in format: 123-456-7890';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep(currentStep + 1);
        showNotification(`Step ${currentStep} completed successfully!`, 'success');
      } else {
        handleSubmit();
      }
    } else {
      showNotification('Please fix the errors before continuing', 'error');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      setErrors({});
    }
  };

  const handleSubmit = () => {
    console.log('Patient Record Submitted:', formData);
    showNotification('Patient record saved successfully!', 'success');

    // Show success screen
    setCurrentStep(6);
  };

  const handleReset = () => {
    setFormData({
      firstName: '',
      lastName: '',
      dateOfBirth: '',
      gender: '',
      phone: '',
      email: '',
      address: '',
      existingConditions: [],
      pastSurgeries: '',
      familyHistory: '',
      currentMedications: [],
      allergies: [],
      emergencyName: '',
      emergencyRelationship: '',
      emergencyPhone: ''
    });
    setCurrentStep(1);
    setErrors({});
    setNotification('');
  };

  const updateFormData = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // Clear error for this field when user types
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  return (
    <div className="App">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1>🏥 Harbor Health Clinics</h1>
          <p className="header-subtitle">Patient Records Management System</p>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.message}
        </div>
      )}

      {/* Main Content */}
      <main className="main-content">
        {currentStep <= totalSteps ? (
          <div className="form-container">
            {/* Progress Bar */}
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

            {/* Step Content */}
            <div className="step-content">
              {currentStep === 1 && (
                <Step1PersonalInfo
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                />
              )}
              {currentStep === 2 && (
                <Step2MedicalHistory
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                />
              )}
              {currentStep === 3 && (
                <Step3Medications
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                />
              )}
              {currentStep === 4 && (
                <Step4Allergies
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                />
              )}
              {currentStep === 5 && (
                <Step5EmergencyContact
                  formData={formData}
                  updateFormData={updateFormData}
                  errors={errors}
                />
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="button-container">
              {currentStep > 1 && (
                <button className="btn btn-secondary" onClick={handleBack}>
                  ← Back
                </button>
              )}
              <button className="btn btn-primary" onClick={handleNext}>
                {currentStep === totalSteps ? 'Submit' : 'Next →'}
              </button>
            </div>
          </div>
        ) : (
          // Success Screen
          <div className="success-screen">
            <div className="success-icon">✓</div>
            <h2>Patient Record Saved Successfully!</h2>
            <p>The patient information has been securely stored in the system.</p>

            <div className="summary-box">
              <h3>Patient Summary:</h3>
              <p><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
              <p><strong>Date of Birth:</strong> {formData.dateOfBirth}</p>
              <p><strong>Email:</strong> {formData.email}</p>
              <p><strong>Phone:</strong> {formData.phone}</p>
              <p><strong>Medications:</strong> {formData.currentMedications.length} listed</p>
              <p><strong>Allergies:</strong> {formData.allergies.length} listed</p>
            </div>

            <button className="btn btn-primary" onClick={handleReset}>
              Register New Patient
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <p>Harbor Health Clinics © 2026 | Secure Patient Records Management</p>
        <p className="footer-note">Chapter 15 Principles: Field Validation • User Feedback • Sequential Flow • Auto-fill • Clear Guidelines</p>
      </footer>
    </div>
  );
}

export default App;
