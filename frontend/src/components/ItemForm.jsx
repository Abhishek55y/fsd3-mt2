import React, { useEffect, useState } from 'react';
import {
  ITEM_CATEGORIES,
  REPORT_TYPES,
  ITEM_STATUSES,
} from '../services/item.service';

const getTodayDate = () => new Date().toISOString().split('T')[0];

const buildInitialValues = (initialData) => ({
  itemName: initialData?.itemName || '',
  description: initialData?.description || '',
  reportType: initialData?.reportType || 'Lost',
  category: initialData?.category || 'Electronics',
  location: initialData?.location || '',
  reportDate: initialData?.reportDate
    ? new Date(initialData.reportDate).toISOString().split('T')[0]
    : getTodayDate(),
  studentName: initialData?.studentName || '',
  rollNumber: initialData?.rollNumber || '',
  contactEmail: initialData?.contactEmail || '',
  status: initialData?.status || 'Open',
});

function ItemForm({
  initialData = null,
  onSubmit,
  onCancel = null,
  isSubmitting = false,
  submitLabel = 'Submit Report',
  showStatusField = false,
}) {
  const [formValues, setFormValues] = useState(() => buildInitialValues(initialData));
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormValues(buildInitialValues(initialData));
    setErrors({});
  }, [initialData]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};

    if (!formValues.itemName.trim()) {
      nextErrors.itemName = 'Please enter the item name.';
    }
    if (!formValues.description.trim()) {
      nextErrors.description = 'Please describe the item clearly.';
    } else if (formValues.description.trim().length < 10) {
      nextErrors.description = 'Description should be at least 10 characters.';
    }
    if (!REPORT_TYPES.includes(formValues.reportType)) {
      nextErrors.reportType = 'Please choose Lost or Found.';
    }
    if (!ITEM_CATEGORIES.includes(formValues.category)) {
      nextErrors.category = 'Please select a valid category.';
    }
    if (!formValues.location.trim()) {
      nextErrors.location = 'Please enter where the item was lost or found.';
    }
    if (!formValues.reportDate) {
      nextErrors.reportDate = 'Please select the report date.';
    }
    if (!formValues.studentName.trim()) {
      nextErrors.studentName = 'Please enter your full name.';
    }
    if (!formValues.rollNumber.trim()) {
      nextErrors.rollNumber = 'Please enter your roll number.';
    }
    if (!formValues.contactEmail.trim()) {
      nextErrors.contactEmail = 'Please enter a contact email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formValues.contactEmail.trim())) {
      nextErrors.contactEmail = 'Please enter a valid email address.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!validate()) return;

    const payload = {
      itemName: formValues.itemName.trim(),
      description: formValues.description.trim(),
      reportType: formValues.reportType,
      category: formValues.category,
      location: formValues.location.trim(),
      reportDate: formValues.reportDate,
      studentName: formValues.studentName.trim(),
      rollNumber: formValues.rollNumber.trim(),
      contactEmail: formValues.contactEmail.trim(),
    };

    if (showStatusField) {
      payload.status = formValues.status;
    }

    await onSubmit(payload);
  };

  return (
    <form onSubmit={handleSubmit} noValidate id="item-report-form">
      <div className="form-grid">
        <div className="form-section-title">Item Information</div>

        <div className="form-group form-group-full">
          <span className="form-label">
            Report Type <span className="required-mark">*</span>
          </span>
          <div className="radio-pair">
            {REPORT_TYPES.map((type) => {
              const isSelected = formValues.reportType === type;
              const selectedClass = isSelected
                ? type === 'Lost'
                  ? 'selected-lost'
                  : 'selected-found'
                : '';

              return (
                <label
                  key={type}
                  className={`radio-option ${selectedClass}`}
                  htmlFor={`report-type-${type.toLowerCase()}`}
                >
                  <input
                    id={`report-type-${type.toLowerCase()}`}
                    type="radio"
                    name="reportType"
                    value={type}
                    checked={isSelected}
                    onChange={handleChange}
                  />
                  <span>{type === 'Lost' ? 'Lost Item' : 'Found Item'}</span>
                </label>
              );
            })}
          </div>
          {errors.reportType && <span className="form-error">{errors.reportType}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="itemName" className="form-label">
            Item Name <span className="required-mark">*</span>
          </label>
          <input
            id="itemName"
            name="itemName"
            type="text"
            className={`form-input ${errors.itemName ? 'invalid' : ''}`}
            placeholder="e.g., Black Wireless Earbuds"
            value={formValues.itemName}
            onChange={handleChange}
            maxLength={120}
          />
          {errors.itemName && <span className="form-error">{errors.itemName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="category" className="form-label">
            Category <span className="required-mark">*</span>
          </label>
          <select
            id="category"
            name="category"
            className={`form-select ${errors.category ? 'invalid' : ''}`}
            value={formValues.category}
            onChange={handleChange}
          >
            {ITEM_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          {errors.category && <span className="form-error">{errors.category}</span>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="description" className="form-label">
            Description <span className="required-mark">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            className={`form-textarea ${errors.description ? 'invalid' : ''}`}
            placeholder="Include identifying details such as color, brand, stickers, or distinguishing marks."
            value={formValues.description}
            onChange={handleChange}
            maxLength={1000}
          />
          {errors.description ? (
            <span className="form-error">{errors.description}</span>
          ) : (
            <span className="form-hint">
              Avoid posting sensitive details like full ID numbers or passwords.
            </span>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="location" className="form-label">
            Campus Location <span className="required-mark">*</span>
          </label>
          <input
            id="location"
            name="location"
            type="text"
            className={`form-input ${errors.location ? 'invalid' : ''}`}
            placeholder="e.g., Central Library, 2nd Floor"
            value={formValues.location}
            onChange={handleChange}
            maxLength={200}
          />
          {errors.location && <span className="form-error">{errors.location}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="reportDate" className="form-label">
            Date <span className="required-mark">*</span>
          </label>
          <input
            id="reportDate"
            name="reportDate"
            type="date"
            className={`form-input ${errors.reportDate ? 'invalid' : ''}`}
            value={formValues.reportDate}
            onChange={handleChange}
          />
          {errors.reportDate && <span className="form-error">{errors.reportDate}</span>}
        </div>

        {showStatusField && (
          <div className="form-group">
            <label htmlFor="status" className="form-label">
              Status
            </label>
            <select
              id="status"
              name="status"
              className="form-select"
              value={formValues.status}
              onChange={handleChange}
            >
              {ITEM_STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        )}

        <hr className="form-divider" />
        <div className="form-section-title">Reporter Contact Details</div>

        <div className="form-group">
          <label htmlFor="studentName" className="form-label">
            Student Name <span className="required-mark">*</span>
          </label>
          <input
            id="studentName"
            name="studentName"
            type="text"
            className={`form-input ${errors.studentName ? 'invalid' : ''}`}
            placeholder="e.g., Aarav Sharma"
            value={formValues.studentName}
            onChange={handleChange}
            maxLength={100}
          />
          {errors.studentName && <span className="form-error">{errors.studentName}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber" className="form-label">
            Roll Number <span className="required-mark">*</span>
          </label>
          <input
            id="rollNumber"
            name="rollNumber"
            type="text"
            className={`form-input ${errors.rollNumber ? 'invalid' : ''}`}
            placeholder="e.g., 23CSE1042"
            value={formValues.rollNumber}
            onChange={handleChange}
            maxLength={40}
          />
          {errors.rollNumber && <span className="form-error">{errors.rollNumber}</span>}
        </div>

        <div className="form-group form-group-full">
          <label htmlFor="contactEmail" className="form-label">
            Contact Email <span className="required-mark">*</span>
          </label>
          <input
            id="contactEmail"
            name="contactEmail"
            type="email"
            className={`form-input ${errors.contactEmail ? 'invalid' : ''}`}
            placeholder="e.g., student@campus.edu"
            value={formValues.contactEmail}
            onChange={handleChange}
          />
          {errors.contactEmail && <span className="form-error">{errors.contactEmail}</span>}
        </div>
      </div>

      <div className="form-actions">
        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={isSubmitting}
          id="submit-item-btn"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default ItemForm;
