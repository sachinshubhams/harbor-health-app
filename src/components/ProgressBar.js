import React from 'react';

function ProgressBar({ currentStep, totalSteps }) {
  const progress = (currentStep / totalSteps) * 100;

  const steps = [
    { number: 1, label: 'Personal Info' },
    { number: 2, label: 'Medical History' },
    { number: 3, label: 'Medications' },
    { number: 4, label: 'Allergies' },
    { number: 5, label: 'Emergency Contact' }
  ];

  return (
    <div className="progress-bar-container">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>

      <div className="progress-steps">
        {steps.map(step => (
          <div
            key={step.number}
            className={`progress-step ${currentStep >= step.number ? 'completed' : ''} ${currentStep === step.number ? 'active' : ''}`}
          >
            <div className="step-circle">
              {currentStep > step.number ? '✓' : step.number}
            </div>
            <div className="step-label">{step.label}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProgressBar;
