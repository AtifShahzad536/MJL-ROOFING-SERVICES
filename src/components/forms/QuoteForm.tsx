import React, { useState } from 'react';
import { Upload, CheckCircle2, AlertCircle } from 'lucide-react';
import { ROOFING_SERVICES } from '../../data/services';
import { Button } from '../common/Button';
import './QuoteForm.css';

interface FormValues {
  name: string;
  phone: string;
  email: string;
  propertyArea: string;
  serviceNeeded: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  phone: '',
  email: '',
  propertyArea: '',
  serviceNeeded: '',
  message: '',
};

export const QuoteForm: React.FC = () => {
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!values.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!values.phone.trim()) nextErrors.phone = 'Please enter your phone number.';
    if (!values.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.propertyArea.trim()) {
      nextErrors.propertyArea = 'Please enter your area or postcode (e.g. Hessle, Hull).';
    }
    if (!values.serviceNeeded) nextErrors.serviceNeeded = 'Please select the service needed.';
    if (!values.message.trim() || values.message.trim().length < 12) {
      nextErrors.message = 'Please add a short note about the roof work needed.';
    }
    return nextErrors;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormValues]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files ? Array.from(e.target.files).slice(0, 5) : [];
    setFiles(selected);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setFiles([]);
    setErrors({});
    setSubmitted(false);
  };

  if (submitted) {
    return (
      <div className="quote-form-success card" role="status" aria-live="polite">
        <CheckCircle2 size={32} strokeWidth={1.6} className="quote-form-success__icon" aria-hidden="true" />
        <h3>Thank you, {values.name}</h3>
        <p>
          Your quote request for <strong>{values.serviceNeeded}</strong> in{' '}
          <strong>{values.propertyArea}</strong>
          {files.length > 0 ? ` with ${files.length} attached photo(s)` : ''} has been recorded.
        </p>
        <p>
          If you would like to speak directly with Mike Ledger, please call{' '}
          <a href="tel:07966100558">07966 100558</a>.
        </p>
        <Button variant="secondary" onClick={handleReset}>
          Send Another Request
        </Button>
      </div>
    );
  }

  return (
    <form className="quote-form card" onSubmit={handleSubmit} noValidate>
      <div className="quote-form__grid">
        <div className="quote-form__field">
          <label htmlFor="name" className="quote-form__label">
            Name <span className="quote-form__req">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={values.name}
            onChange={handleChange}
            className={`quote-form__input ${errors.name ? 'has-error' : ''}`}
            placeholder="Your full name"
          />
          {errors.name && (
            <span className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.name}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="phone" className="quote-form__label">
            Phone <span className="quote-form__req">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={handleChange}
            className={`quote-form__input ${errors.phone ? 'has-error' : ''}`}
            placeholder="e.g. 07966 100558"
          />
          {errors.phone && (
            <span className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.phone}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="email" className="quote-form__label">
            Email <span className="quote-form__req">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={values.email}
            onChange={handleChange}
            className={`quote-form__input ${errors.email ? 'has-error' : ''}`}
            placeholder="you@example.co.uk"
          />
          {errors.email && (
            <span className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.email}
            </span>
          )}
        </div>

        <div className="quote-form__field">
          <label htmlFor="propertyArea" className="quote-form__label">
            Property area <span className="quote-form__req">*</span>
          </label>
          <input
            id="propertyArea"
            name="propertyArea"
            type="text"
            value={values.propertyArea}
            onChange={handleChange}
            className={`quote-form__input ${errors.propertyArea ? 'has-error' : ''}`}
            placeholder="e.g. Hessle, Hull, Kirk Ella"
          />
          {errors.propertyArea && (
            <span className="quote-form__error" role="alert">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.propertyArea}
            </span>
          )}
        </div>
      </div>

      <div className="quote-form__field">
        <label htmlFor="serviceNeeded" className="quote-form__label">
          Service needed <span className="quote-form__req">*</span>
        </label>
        <select
          id="serviceNeeded"
          name="serviceNeeded"
          value={values.serviceNeeded}
          onChange={handleChange}
          className={`quote-form__input ${errors.serviceNeeded ? 'has-error' : ''}`}
        >
          <option value="">Select a roofing service...</option>
          {ROOFING_SERVICES.map((svc) => (
            <option key={svc.id} value={svc.title}>
              {svc.title}
            </option>
          ))}
        </select>
        {errors.serviceNeeded && (
          <span className="quote-form__error" role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.serviceNeeded}
          </span>
        )}
      </div>

      <div className="quote-form__field">
        <label htmlFor="message" className="quote-form__label">
          Message <span className="quote-form__req">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          value={values.message}
          onChange={handleChange}
          className={`quote-form__input quote-form__textarea ${errors.message ? 'has-error' : ''}`}
          placeholder="Tell Mike briefly about the roof, leak or repair needed."
        />
        {errors.message && (
          <span className="quote-form__error" role="alert">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.message}
          </span>
        )}
      </div>

      <div className="quote-form__field">
        <label htmlFor="roofPhotos" className="quote-form__label">
          Optional photo upload
        </label>
        <label htmlFor="roofPhotos" className="quote-form__upload">
          <Upload size={18} strokeWidth={1.75} aria-hidden="true" />
          <div className="quote-form__upload-text">
            <span>
              {files.length > 0
                ? `${files.length} file(s) selected: ${files.map((f) => f.name).join(', ')}`
                : 'Attach photos of the roof, chimney or guttering (optional)'}
            </span>
          </div>
          <input
            id="roofPhotos"
            name="roofPhotos"
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      <Button type="submit" variant="clay" size="lg" fullWidth>
        Request a Quote
      </Button>
    </form>
  );
};
