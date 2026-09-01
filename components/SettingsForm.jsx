"use client";
import { useState } from "react";

const initialValues = {
  fullName: "",
  email: "",
  role: "",
  experience: "",
  password: "",
  confirmPassword: "",
};

const roles = [
  "Frontend Developer",
  "Backend Developer",
  "Full Stack Developer",
  "AI/ML Engineer",
  "Data Scientist",
  "UI/UX Designer",
];

const experienceLevels = ["Beginner", "Intermediate", "Advanced"];

function validate(values) {
  const errors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = "Full name must contain at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.role) {
    errors.role = "Please select your target interview role.";
  }

  if (!values.experience) {
    errors.experience = "Please select your experience level.";
  }

  if (values.password && values.password.length < 8) {
    errors.password = "Password must contain at least 8 characters.";
  }

  if (values.password && !values.confirmPassword) {
    errors.confirmPassword = "Please confirm your new password.";
  } else if (
    values.password &&
    values.password !== values.confirmPassword
  ) {
    errors.confirmPassword = "Passwords do not match.";
  }

  return errors;
}

function FieldIcon({ type }) {
  if (type === "user") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="8" r="3.5" />
        <path d="M5 20c.8-3.5 3.1-5.5 7-5.5s6.2 2 7 5.5" />
      </svg>
    );
  }

  if (type === "mail") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m4 7 8 6 8-6" />
      </svg>
    );
  }

  if (type === "briefcase") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="3" y="7" width="18" height="13" rx="2" />
        <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" />
      </svg>
    );
  }

  if (type === "layers") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m4 12 8 4 8-4" />
        <path d="m4 16 8 4 8-4" />
      </svg>
    );
  }

  if (type === "lock") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="10" width="16" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
    );
  }

  return null;
}

function InputField({
  id,
  label,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
  icon,
  autoComplete,
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <div className={`input-wrapper ${error ? "has-error" : ""}`}>
        <span className="input-icon">
          <FieldIcon type={icon} />
        </span>

        <input
          id={id}
          name={id}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        />
      </div>

      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  icon,
}) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <div className={`input-wrapper select-wrapper ${error ? "has-error" : ""}`}>
        <span className="input-icon">
          <FieldIcon type={icon} />
        </span>

        <select
          id={id}
          name={id}
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
        >
          <option value="" disabled>
            {placeholder}
          </option>

          {options.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>

        <span className="select-arrow">⌄</span>
      </div>

      {error && (
        <p className="field-error" id={`${id}-error`}>
          {error}
        </p>
      )}
    </div>
  );
}

export default function SettingsForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setValues((current) => ({
      ...current,
      [name]: value,
    }));

    setStatus("");

    setErrors((current) => {
      const nextErrors = { ...current };
      delete nextErrors[name];

      if (name === "password" || name === "confirmPassword") {
        delete nextErrors.confirmPassword;
        delete nextErrors.password;
      }

      return nextErrors;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus("error");

      const firstInvalidField = Object.keys(validationErrors)[0];

      requestAnimationFrame(() => {
        document.getElementById(firstInvalidField)?.focus();
      });

      return;
    }

    setErrors({});
    setStatus("");
    setIsSaving(true);

    // Simulated update because this assignment does not require a backend.
    window.setTimeout(() => {
      setIsSaving(false);
      setStatus("success");
    }, 900);
  }

  function handleReset() {
    setValues(initialValues);
    setErrors({});
    setStatus("");
  }

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <section className="form-section">
        <div className="section-heading">
          <div className="section-number">01</div>

          <div>
            <h2>Personal information</h2>
            <p>
              Keep your profile details up to date so PrepAI can personalize
              your experience.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <InputField
            id="fullName"
            label="Full name"
            value={values.fullName}
            onChange={handleChange}
            error={errors.fullName}
            placeholder="e.g. Alex Morgan"
            icon="user"
            autoComplete="name"
          />

          <InputField
            id="email"
            label="Email address"
            type="email"
            value={values.email}
            onChange={handleChange}
            error={errors.email}
            placeholder="you@example.com"
            icon="mail"
            autoComplete="email"
          />
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading">
          <div className="section-number">02</div>

          <div>
            <h2>Interview profile</h2>
            <p>
              Tell us where you're heading. These preferences help tailor your
              preparation journey.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <SelectField
            id="role"
            label="Target interview role"
            value={values.role}
            onChange={handleChange}
            options={roles}
            placeholder="Choose your target role"
            error={errors.role}
            icon="briefcase"
          />

          <SelectField
            id="experience"
            label="Experience level"
            value={values.experience}
            onChange={handleChange}
            options={experienceLevels}
            placeholder="Choose your experience level"
            error={errors.experience}
            icon="layers"
          />
        </div>
      </section>

      <section className="form-section">
        <div className="section-heading">
          <div className="section-number">03</div>

          <div>
            <h2>Security</h2>
            <p>
              Leave these fields empty if you don't want to change your
              password.
            </p>
          </div>
        </div>

        <div className="form-grid">
          <InputField
            id="password"
            label="New password"
            type="password"
            value={values.password}
            onChange={handleChange}
            error={errors.password}
            placeholder="At least 8 characters"
            icon="lock"
            autoComplete="new-password"
          />

          <InputField
            id="confirmPassword"
            label="Confirm new password"
            type="password"
            value={values.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
            placeholder="Repeat your new password"
            icon="lock"
            autoComplete="new-password"
          />
        </div>
      </section>

      {status === "success" && (
        <div className="feedback success-message" role="status">
          <span className="feedback-icon">✓</span>
          <div>
            <strong>Changes saved successfully</strong>
            <p>Your PrepAI profile has been updated.</p>
          </div>
        </div>
      )}

      {status === "error" && Object.keys(errors).length > 0 && (
        <div className="feedback error-message" role="alert">
          <span className="feedback-icon">!</span>
          <div>
            <strong>We couldn't save your changes</strong>
            <p>Please review the highlighted fields and try again.</p>
          </div>
        </div>
      )}

      <div className="form-actions">
        <button
          type="button"
          className="button button-secondary"
          onClick={handleReset}
          disabled={isSaving}
        >
          Reset
        </button>

        <button
          type="submit"
          className="button button-primary"
          disabled={isSaving}
        >
          {isSaving ? (
            <>
              <span className="spinner" aria-hidden="true" />
              Saving changes...
            </>
          ) : (
            <>
              Save changes
              <span aria-hidden="true">→</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}