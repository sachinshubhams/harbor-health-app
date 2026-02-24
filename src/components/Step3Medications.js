import React, { useState } from 'react';

function Step3Medications({ formData, updateFormData, errors }) {
  const [medicationInput, setMedicationInput] = useState('');
  const [dosageInput, setDosageInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Common medications for auto-complete
  const commonMedications = [
    'Aspirin',
    'Ibuprofen',
    'Acetaminophen (Tylenol)',
    'Lisinopril',
    'Metformin',
    'Atorvastatin (Lipitor)',
    'Amlodipine',
    'Omeprazole',
    'Levothyroxine',
    'Albuterol',
    'Metoprolol',
    'Losartan',
    'Gabapentin',
    'Hydrochlorothiazide',
    'Sertraline (Zoloft)',
    'Simvastatin',
    'Prednisone',
    'Amoxicillin',
    'Warfarin',
    'Insulin'
  ];

  const filteredSuggestions = commonMedications.filter(med =>
    med.toLowerCase().includes(medicationInput.toLowerCase())
  );

  const addMedication = () => {
    if (medicationInput.trim()) {
      const newMed = {
        name: medicationInput.trim(),
        dosage: dosageInput.trim() || 'As directed',
        id: Date.now()
      };

      const newMedications = [...formData.currentMedications, newMed];
      updateFormData('currentMedications', newMedications);

      setMedicationInput('');
      setDosageInput('');
      setShowSuggestions(false);
    }
  };

  const removeMedication = (id) => {
    const newMedications = formData.currentMedications.filter(med => med.id !== id);
    updateFormData('currentMedications', newMedications);
  };

  const selectSuggestion = (medication) => {
    setMedicationInput(medication);
    setShowSuggestions(false);
  };

  return (
    <div className="step-form">
      <h2>Step 3: Current Medications</h2>
      <p className="step-description">List all medications the patient is currently taking (Optional)</p>

      <div className="medication-entry-section">
        <div className="form-row">
          <div className="form-group autocomplete-wrapper">
            <label htmlFor="medicationName">
              Medication Name
            </label>
            <input
              type="text"
              id="medicationName"
              value={medicationInput}
              onChange={(e) => {
                setMedicationInput(e.target.value);
                setShowSuggestions(e.target.value.length > 0);
              }}
              onFocus={() => setShowSuggestions(medicationInput.length > 0)}
              placeholder="Start typing medication name..."
            />

            {/* Auto-complete suggestions */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {filteredSuggestions.slice(0, 8).map(med => (
                  <div
                    key={med}
                    className="suggestion-item"
                    onClick={() => selectSuggestion(med)}
                  >
                    💊 {med}
                  </div>
                ))}
              </div>
            )}
            <span className="field-hint">✓ Auto-complete enabled - suggestions will appear as you type</span>
          </div>

          <div className="form-group">
            <label htmlFor="dosage">
              Dosage/Frequency
            </label>
            <input
              type="text"
              id="dosage"
              value={dosageInput}
              onChange={(e) => setDosageInput(e.target.value)}
              placeholder="e.g., 10mg twice daily"
            />
            <span className="field-hint">Optional: Include dosage and frequency</span>
          </div>
        </div>

        <button
          type="button"
          onClick={addMedication}
          className="btn btn-secondary"
          disabled={!medicationInput.trim()}
        >
          + Add Medication
        </button>
      </div>

      {/* Current Medications List */}
      {formData.currentMedications.length > 0 && (
        <div className="medications-list">
          <h3>Current Medications ({formData.currentMedications.length})</h3>
          <div className="medication-cards">
            {formData.currentMedications.map(med => (
              <div key={med.id} className="medication-card">
                <div className="med-info">
                  <strong>💊 {med.name}</strong>
                  <span className="med-dosage">{med.dosage}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeMedication(med.id)}
                  className="remove-btn"
                  title="Remove medication"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {formData.currentMedications.length === 0 && (
        <div className="empty-state">
          <p>No medications added yet. Add medications above or skip this step if not applicable.</p>
        </div>
      )}

      <div className="info-box">
        <strong>✓ Data Entry Tip:</strong> Use the auto-complete feature by typing the first few letters of a medication name. Include dosage and frequency for accuracy.
      </div>
    </div>
  );
}

export default Step3Medications;
