import React, { useState } from 'react';

function Step4Allergies({ formData, updateFormData, errors }) {
  const [allergyInput, setAllergyInput] = useState('');
  const [reactionInput, setReactionInput] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Common allergies for auto-complete
  const commonAllergies = [
    'Penicillin',
    'Sulfa drugs',
    'Aspirin',
    'Ibuprofen',
    'Codeine',
    'Latex',
    'Peanuts',
    'Tree nuts',
    'Shellfish',
    'Eggs',
    'Milk/Dairy',
    'Soy',
    'Wheat/Gluten',
    'Bee stings',
    'Pollen',
    'Dust mites',
    'Pet dander',
    'Mold',
    'None known'
  ];

  const filteredSuggestions = commonAllergies.filter(allergy =>
    allergy.toLowerCase().includes(allergyInput.toLowerCase())
  );

  const addAllergy = () => {
    if (allergyInput.trim()) {
      const newAllergy = {
        allergen: allergyInput.trim(),
        reaction: reactionInput.trim() || 'Not specified',
        id: Date.now()
      };

      const newAllergies = [...formData.allergies, newAllergy];
      updateFormData('allergies', newAllergies);

      setAllergyInput('');
      setReactionInput('');
      setShowSuggestions(false);
    }
  };

  const removeAllergy = (id) => {
    const newAllergies = formData.allergies.filter(allergy => allergy.id !== id);
    updateFormData('allergies', newAllergies);
  };

  const selectSuggestion = (allergy) => {
    setAllergyInput(allergy);
    setShowSuggestions(false);
  };

  return (
    <div className="step-form">
      <h2>Step 4: Allergies</h2>
      <p className="step-description">Document any known allergies to medications, foods, or environmental factors (Optional)</p>

      <div className="allergy-entry-section">
        <div className="form-row">
          <div className="form-group autocomplete-wrapper">
            <label htmlFor="allergyName">
              Allergen
            </label>
            <input
              type="text"
              id="allergyName"
              value={allergyInput}
              onChange={(e) => {
                setAllergyInput(e.target.value);
                setShowSuggestions(e.target.value.length > 0);
              }}
              onFocus={() => setShowSuggestions(allergyInput.length > 0)}
              placeholder="Start typing allergen name..."
            />

            {/* Auto-complete suggestions */}
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="suggestions-dropdown">
                {filteredSuggestions.slice(0, 8).map(allergy => (
                  <div
                    key={allergy}
                    className="suggestion-item"
                    onClick={() => selectSuggestion(allergy)}
                  >
                    ⚠️ {allergy}
                  </div>
                ))}
              </div>
            )}
            <span className="field-hint">✓ Auto-complete enabled - common allergies will appear</span>
          </div>

          <div className="form-group">
            <label htmlFor="reaction">
              Reaction/Symptoms
            </label>
            <input
              type="text"
              id="reaction"
              value={reactionInput}
              onChange={(e) => setReactionInput(e.target.value)}
              placeholder="e.g., Rash, Anaphylaxis, Hives"
            />
            <span className="field-hint">Optional: Describe the allergic reaction</span>
          </div>
        </div>

        <button
          type="button"
          onClick={addAllergy}
          className="btn btn-secondary"
          disabled={!allergyInput.trim()}
        >
          + Add Allergy
        </button>
      </div>

      {/* Allergies List */}
      {formData.allergies.length > 0 && (
        <div className="allergies-list">
          <h3>⚠️ Known Allergies ({formData.allergies.length})</h3>
          <div className="allergy-cards">
            {formData.allergies.map(allergy => (
              <div key={allergy.id} className="allergy-card">
                <div className="allergy-info">
                  <strong>⚠️ {allergy.allergen}</strong>
                  <span className="allergy-reaction">{allergy.reaction}</span>
                </div>
                <button
                  type="button"
                  onClick={() => removeAllergy(allergy.id)}
                  className="remove-btn"
                  title="Remove allergy"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {formData.allergies.length === 0 && (
        <div className="empty-state">
          <p>No allergies documented. Add allergies above or select "None known" if patient has no allergies.</p>
        </div>
      )}

      <div className="info-box warning">
        <strong>⚠️ Important:</strong> Accurate allergy information is critical for patient safety. Include all known drug, food, and environmental allergies.
      </div>
    </div>
  );
}

export default Step4Allergies;
