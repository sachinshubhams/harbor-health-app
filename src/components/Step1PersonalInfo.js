import React from 'react';

function Step1PersonalInfo({ formData, updateFormData, errors }) {
  const handlePhoneChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length <= 10) {
      if (value.length >= 6) {
        value = `${value.slice(0, 3)}-${value.slice(3, 6)}-${value.slice(6)}`;
      } else if (value.length >= 3) {
        value = `${value.slice(0, 3)}-${value.slice(3)}`;
      }
      updateFormData('phone', value);
    }
  };

  return (
    <div className="step-form">
      <h2>Step 1: Personal Information</h2>
      <p className="step-description">Please enter the patient's basic information</p>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="firstName">
            First Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="firstName"
            value={formData.firstName}
            onChange={(e) => updateFormData('firstName', e.target.value)}
            className={errors.firstName ? 'error' : ''}
            placeholder="Enter first name"
          />
          {errors.firstName && <span className="error-message">{errors.firstName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="lastName">
            Last Name <span className="required">*</span>
          </label>
          <input
            type="text"
            id="lastName"
            value={formData.lastName}
            onChange={(e) => updateFormData('lastName', e.target.value)}
            className={errors.lastName ? 'error' : ''}
            placeholder="Enter last name"
          />
          {errors.lastName && <span className="error-message">{errors.lastName}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="dateOfBirth">
            Date of Birth <span className="required">*</span>
          </label>
          <input
            type="date"
            id="dateOfBirth"
            value={formData.dateOfBirth}
            onChange={(e) => updateFormData('dateOfBirth', e.target.value)}
            className={errors.dateOfBirth ? 'error' : ''}
            max={new Date().toISOString().split('T')[0]}
          />
          {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
          <span className="field-hint">Patient must be born in the past</span>
        </div>

        <div className="form-group">
          <label htmlFor="gender">
            Gender <span className="required">*</span>
          </label>
          <select
            id="gender"
            value={formData.gender}
            onChange={(e) => updateFormData('gender', e.target.value)}
            className={errors.gender ? 'error' : ''}
          >
            <option value="">Select gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
            <option value="Prefer not to say">Prefer not to say</option>
          </select>
          {errors.gender && <span className="error-message">{errors.gender}</span>}
        </div>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="phone">
            Phone Number <span className="required">*</span>
          </label>
          <input
            type="tel"
            id="phone"
            value={formData.phone}
            onChange={handlePhoneChange}
            className={errors.phone ? 'error' : ''}
            placeholder="123-456-7890"
          />
          {errors.phone && <span className="error-message">{errors.phone}</span>}
          <span className="field-hint">Format: 123-456-7890 (auto-formatted)</span>
        </div>

        <div className="form-group">
          <label htmlFor="email">
            Email Address <span className="required">*</span>
          </label>
          <input
            type="email"
            id="email"
            value={formData.email}
            onChange={(e) => updateFormData('email', e.target.value)}
            className={errors.email ? 'error' : ''}
            placeholder="patient@example.com"
          />
          {errors.email && <span className="error-message">{errors.email}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="address">
          Home Address <span className="required">*</span>
        </label>
        <textarea
          id="address"
          value={formData.address}
          onChange={(e) => updateFormData('address', e.target.value)}
          className={errors.address ? 'error' : ''}
          placeholder="Enter full address"
          rows="3"
        />
        {errors.address && <span className="error-message">{errors.address}</span>}
      </div>

      <div className="info-box">
        <strong>✓ Data Entry Tip:</strong> All fields marked with * are required. Phone number will be auto-formatted as you type.
      </div>
    </div>
  );
}

export default Step1PersonalInfo;
