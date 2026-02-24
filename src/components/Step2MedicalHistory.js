import React, { useState } from 'react';

function Step2MedicalHistory({ formData, updateFormData, errors }) {
  const [newCondition, setNewCondition] = useState('');

  const commonConditions = [
    'Diabetes',
    'Hypertension (High Blood Pressure)',
    'Asthma',
    'Heart Disease',
    'Arthritis',
    'Cancer',
    'COPD',
    'Kidney Disease',
    'Thyroid Disorder',
    'Depression',
    'Anxiety',
    'None'
  ];

  const addCondition = (condition) => {
    if (condition && !formData.existingConditions.includes(condition)) {
      const newConditions = [...formData.existingConditions, condition];
      updateFormData('existingConditions', newConditions);
      setNewCondition('');
    }
  };

  const removeCondition = (condition) => {
    const newConditions = formData.existingConditions.filter(c => c !== condition);
    updateFormData('existingConditions', newConditions);
  };

  return (
    <div className="step-form">
      <h2>Step 2: Medical History</h2>
      <p className="step-description">Please provide the patient's medical background (Optional)</p>

      <div className="form-group">
        <label>
          Existing Medical Conditions
        </label>
        <div className="conditions-selector">
          {commonConditions.map(condition => (
            <button
              key={condition}
              type="button"
              className={`condition-btn ${formData.existingConditions.includes(condition) ? 'selected' : ''}`}
              onClick={() => {
                if (formData.existingConditions.includes(condition)) {
                  removeCondition(condition);
                } else {
                  addCondition(condition);
                }
              }}
            >
              {formData.existingConditions.includes(condition) && '✓ '}
              {condition}
            </button>
          ))}
        </div>

        {formData.existingConditions.length > 0 && (
          <div className="selected-items">
            <strong>Selected Conditions:</strong>
            {formData.existingConditions.map(condition => (
              <span key={condition} className="selected-tag">
                {condition}
                <button
                  type="button"
                  onClick={() => removeCondition(condition)}
                  className="remove-tag"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}

        <div className="custom-entry">
          <input
            type="text"
            value={newCondition}
            onChange={(e) => setNewCondition(e.target.value)}
            placeholder="Add custom condition..."
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addCondition(newCondition);
              }
            }}
          />
          <button
            type="button"
            onClick={() => addCondition(newCondition)}
            className="btn btn-small"
            disabled={!newCondition.trim()}
          >
            Add
          </button>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="pastSurgeries">
          Past Surgeries
        </label>
        <textarea
          id="pastSurgeries"
          value={formData.pastSurgeries}
          onChange={(e) => updateFormData('pastSurgeries', e.target.value)}
          placeholder="List any past surgeries and approximate dates (e.g., Appendectomy - 2015)"
          rows="4"
        />
        <span className="field-hint">Include surgery name and year if known</span>
      </div>

      <div className="form-group">
        <label htmlFor="familyHistory">
          Family Medical History
        </label>
        <textarea
          id="familyHistory"
          value={formData.familyHistory}
          onChange={(e) => updateFormData('familyHistory', e.target.value)}
          placeholder="List significant family medical history (e.g., Father - Heart Disease, Mother - Diabetes)"
          rows="4"
        />
        <span className="field-hint">Include relationship and condition</span>
      </div>

      <div className="info-box">
        <strong>✓ Data Entry Tip:</strong> Select common conditions from the buttons above or add custom ones. This information helps providers give better care.
      </div>
    </div>
  );
}

export default Step2MedicalHistory;
