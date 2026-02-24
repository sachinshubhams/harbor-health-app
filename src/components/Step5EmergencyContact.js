import React from 'react';

function Step5EmergencyContact({ formData, updateFormData, errors }) {
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      if (value.length >= 6) {
        value = `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
      } else if (value.length >= 3) {
        value = `${value.slice(0, 3)}-${value.slice(3)}`;
      }
      updateFormData('emergencyPhone', value);
    }
  };

  const commonRelationships = [
    'Spouse',
    'Parent',
    'Child',
    'Sibling',
    'Friend',
    'Partner',
    'Guardian',
    'Other'
  ];

  return (
    <div className="step-form">
      <h2>Step 5: Emergency Contact</h2>
      <p className="step-description">Provide information for someone to contact in case of emergency</p>

      <div className="form-group">
        <label htmlFor="emergencyName">
          Full Name <span className="required">*</span>
        </label>
        <input
          type="text"
          id="emergencyName"
          value={formData.emergencyName}
          onChange={(e) => updateFormData('emergencyName', e.target.value)}
          className={errors.emergencyName ? 'error' : ''}
          placeholder="Enter emergency contact's full name"
        />
        {errors.emergencyName && <span className="error-message">{errors.emergencyName}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="emergencyRelationship">
          Relationship <span className="required">*</span>
        </label>
        <select
          id="emergencyRelationship"
          value={formData.emergencyRelationship}
          onChange={(e) => updateFormData('emergencyRelationship', e.target.value)}
          className={errors.emergencyRelationship ? 'error' : ''}
        >
          <option value="">Select relationship</option>
          {commonRelationships.map(rel => (
            <option key={rel} value={rel}>{rel}</option>
          ))}
        </select>
        {errors.emergencyRelationship && <span className="error-message">{errors.emergencyRelationship}</span>}
        <span className="field-hint">Choose the contact's relationship to the patient</span>
      </div>

      <div className="form-group">
        <label htmlFor="emergencyPhone">
          Phone Number <span className="required">*</span>
        </label>
        <input
          type="tel"
          id="emergencyPhone"
          value={formData.emergencyPhone}
          onChange={handlePhoneChange}
          className={errors.emergencyPhone ? 'error' : ''}
          placeholder="123-456-7890"
        />
        {errors.emergencyPhone && <span className="error-message">{errors.emergencyPhone}</span>}
        <span className="field-hint">Format: 123-456-7890 (auto-formatted)</span>
      </div>

      <div className="info-box">
        <strong>✓ Data Entry Tip:</strong> Emergency contact information is required. Make sure the contact is someone who can make medical decisions if needed.
      </div>

      <div className="review-section">
        <h3>📋 Review Your Information</h3>
        <p>Before submitting, please verify all information is correct:</p>
        <ul className="review-checklist">
          <li>✓ Personal information (Name, DOB, Contact)</li>
          <li>✓ Medical history and conditions</li>
          <li>✓ Current medications and dosages</li>
          <li>✓ Known allergies and reactions</li>
          <li>✓ Emergency contact details</li>
        </ul>
        <p className="review-note">Click "Submit" below to save the patient record securely.</p>
      </div>
    </div>
  );
}

export default Step5EmergencyContact;
