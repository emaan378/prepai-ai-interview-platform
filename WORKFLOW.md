# AI-Assisted Development Workflow

## Round 1: Vague AI Prompt

The first implementation of the Profile Settings feature was developed on the `feature/vague-ai` branch using a relatively general AI prompt. The prompt communicated the main goal of creating a settings page for PrepAI but provided less detailed guidance about implementation decisions.

The AI produced an initial implementation containing reusable components such as `Button`, `InputField`, and `SettingForm`. This version provided a starting point for the feature, but the prompt did not explicitly define every validation rule, user feedback behavior, accessibility requirement, responsive requirement, or edge case.

This approach showed that a vague prompt can quickly generate a working foundation, but the resulting structure and behavior depend more heavily on the AI's interpretation of the requirements.

## Round 2: Structured AI Prompt

The second implementation was developed on the `feature/structured-ai` branch using a detailed and structured prompt. The requirements explicitly described the required form fields, validation rules, password behavior, error messages, success feedback, loading states, accessibility expectations, responsive design, component structure, and edge cases.

The structured implementation replaced the earlier `SettingForm` with a more comprehensive `SettingsForm` component. The application styling was also significantly expanded through `src/App.css`, creating a more polished and responsive interface.

The form uses controlled React inputs and handles invalid names, invalid email addresses, missing required fields, short passwords, empty password confirmation, and password mismatches. It also prevents invalid submissions and provides success feedback after valid submission.

## Branch Comparison

Git was used to compare `feature/vague-ai` and `feature/structured-ai`. The comparison showed 15 changed files, with 1,197 insertions and 265 deletions. The structured implementation introduced `src/App.css` and a new `src/components/SettingsForm.jsx`, while older components including `Button.jsx`, `InputField.jsx`, and `SettingForm.jsx` were removed.

Other application files, including `App.jsx`, `Settings.jsx`, `index.css`, and `main.jsx`, were updated to support the improved implementation.

## Verification and Learning

The structured version was verified by running `npm run lint` and `npm run build`, both of which completed successfully. Manual testing was also performed for validation behavior, successful submission, responsive layout, and visible focus states.

The main lesson from this workflow is that detailed prompts produce more predictable and targeted results. Explicitly defining functionality, edge cases, accessibility, structure, and verification requirements reduces ambiguity and leads to a more complete implementation.