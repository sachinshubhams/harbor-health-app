# Harbor Health Clinics - Patient Records Management System

A comprehensive data entry system for patient records management implementing Chapter 15 principles of Systems Analysis and Design.

## Setup

```bash
cd harbor-health-app
npm install
npm start
```

Open http://localhost:3003

## Assignment Requirements

This system demonstrates data entry procedures for Harbor Health Clinics following Chapter 15 principles:

### 1. Field Validations ✓
- **Name fields**: Required, cannot be empty
- **Date of Birth**: Must be in the past, date picker prevents future dates
- **Phone numbers**: Auto-formatted to XXX-XXX-XXXX format, validates 10 digits
- **Email**: Pattern validation for proper email format
- **Emergency Contact**: All required fields validated

### 2. User Feedback ✓
- **Success notifications**: Green popup when step is completed
- **Error notifications**: Red popup when validation fails
- **Inline error messages**: Red text below invalid fields
- **Field hints**: Gray italic text providing guidance
- **Visual feedback**: Fields highlight blue on focus, red on error
- **Button states**: Disabled when form is invalid
- **Progress bar**: Visual indicator of completion

### 3. Sequential Flow ✓
- **5-step wizard**: Logical progression through patient intake
  1. Personal Information
  2. Medical History
  3. Current Medications
  4. Allergies
  5. Emergency Contact
- **Progress indicators**: Shows current step and completed steps
- **Back/Next navigation**: Easy movement between steps
- **Final review**: Checklist before submission

### 4. Auto-fill & Predictive Text ✓
- **Phone auto-formatting**: Automatically formats as user types
- **Medication auto-complete**: 20 common medications suggested
- **Allergy auto-complete**: 19 common allergies suggested
- **Dropdown suggestions**: Click to select from common options
- **Medical conditions**: Quick-select buttons for 12 common conditions

### 5. User Training & Guidelines ✓
- **Info boxes**: Blue boxes with data entry tips on each step
- **Field hints**: Context-specific guidance below each field
- **Placeholder text**: Examples of proper format
- **Visual indicators**: Required fields marked with red *
- **Review checklist**: Final verification before submission

## System Features

### 5 Data Entry Steps

**Step 1: Personal Information**
- First Name, Last Name (required)
- Date of Birth (past date validation)
- Gender (dropdown selection)
- Phone Number (auto-formatted)
- Email (format validation)
- Home Address (required)

**Step 2: Medical History** (Optional)
- Existing medical conditions (quick-select buttons + custom entry)
- Past surgeries (free text with guidance)
- Family medical history (free text with guidance)

**Step 3: Current Medications** (Optional)
- Medication name (auto-complete enabled)
- Dosage/frequency
- Add multiple medications
- Visual medication cards

**Step 4: Allergies** (Optional)
- Allergen name (auto-complete enabled)
- Reaction/symptoms
- Add multiple allergies
- Warning indicator for patient safety

**Step 5: Emergency Contact** (Required)
- Contact name (required)
- Relationship (dropdown)
- Phone number (auto-formatted, required)
- Final review checklist

### Data Integrity Features

- **Required field validation**: Cannot proceed without completing required fields
- **Format validation**: Phone, email, date formats enforced
- **Logical validation**: DOB must be past, prevents data entry errors
- **Duplicate prevention**: Cannot add same medication/allergy twice
- **Clear error recovery**: Error messages guide users to fix issues
- **Auto-save indicators**: Success confirmation after each step

### Accessibility Features

- **Large fonts**: Readable for all ages
- **High contrast**: Blue/purple gradient, clear text
- **Clear labels**: Every field properly labeled
- **Keyboard navigation**: Tab through fields
- **Mobile responsive**: Works on phone/tablet/desktop
- **Touch-friendly**: Large buttons, adequate spacing

## Technical Implementation

**Technology Stack:**
- React 18.2.0 (JavaScript library)
- CSS3 (responsive styling)
- Client-side validation
- State management with React hooks

**Chapter 15 Principles Applied:**

| Principle | Implementation | Location |
|-----------|---------------|----------|
| Field Validations | Regex patterns, required checks, date validation | App.js lines 49-96 |
| User Feedback | Notifications, error messages, visual states | App.css lines 43-76, 243-256 |
| Sequential Flow | 5-step wizard with progress bar | App.js lines 11-42, ProgressBar.js |
| Auto-fill/Predictive | Phone formatting, medication/allergy autocomplete | Step1, Step3, Step4 components |
| User Guidelines | Info boxes, field hints, placeholders | All Step components |

## Data Entry Procedure

1. **Start**: Click on application, see progress bar
2. **Step 1**: Enter personal information, validation occurs in real-time
3. **Navigation**: Click "Next" to proceed (validates current step first)
4. **Optional Steps**: Steps 2-4 can be skipped or filled partially
5. **Final Step**: Review checklist, submit patient record
6. **Confirmation**: Success screen with patient summary
7. **Reset**: Option to register another patient

## Validation Rules

| Field | Rule | Format/Example |
|-------|------|----------------|
| First/Last Name | Required, non-empty | John Doe |
| Date of Birth | Required, must be past | MM/DD/YYYY |
| Gender | Required, dropdown | Male/Female/Other |
| Phone | Required, 10 digits | 123-456-7890 |
| Email | Required, valid format | patient@example.com |
| Address | Required, non-empty | 123 Main St, City, State ZIP |
| Emergency Name | Required, non-empty | Jane Doe |
| Emergency Relationship | Required, dropdown | Spouse/Parent/Child/etc. |
| Emergency Phone | Required, 10 digits | 123-456-7890 |

## User Guidelines Document

See separate document "Harbor_Health_User_Guidelines.pdf" for:
- Step-by-step instructions
- Field descriptions
- Validation rules
- Troubleshooting tips
- Best practices

## Screenshots

1. Step 1 - Personal Information with validation
2. Step 3 - Medications with auto-complete dropdown
3. Step 4 - Allergies with suggestions
4. Success screen with patient summary

## Chapter 15 Learning Outcomes Demonstrated

- **LO1**: Understanding of data entry field design and validation
- **LO2**: Implementation of user feedback mechanisms
- **LO3**: Application of sequential workflow design
- **LO4**: Use of automation (auto-fill, predictive text)
- **LO5**: Creation of user training materials and guidelines

## Future Enhancements

- Database integration for persistent storage
- Barcode scanning for medication entry
- Integration with Electronic Health Records (EHR)
- Multi-language support
- Voice input for accessibility
- Insurance information capture
- Appointment scheduling integration

---

**Developed for**: Systems Analysis and Design
**Institution**: Harbor Health Clinics Digital Transformation Initiative
**Focus**: Accurate, efficient data entry for patient safety and care quality
