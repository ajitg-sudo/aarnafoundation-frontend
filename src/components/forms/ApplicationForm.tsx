import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  UserPlus,
  Calendar,
  MapPin,
  Phone,
  User,
  Home,
  Book,
  X,
  CreditCard,
  GraduationCap,
} from 'lucide-react';
import { ApiError, submitApplication } from '../../api/submissions';
import FormField from '../ui/FormField';
import SubmitButton from '../ui/SubmitButton';
import LoadingOverlay from '../ui/LoadingOverlay';
import { showError, showSuccess, showWarning } from '../../lib/toast';
import { publicAsset } from '../../lib/publicAssets';
import type { FormErrors } from '../../types/forms';
import { indianColleges } from '../../utils/indianColleges';
import {
  digitsOnly,
  isValidAadhar,
  isValidPhone,
  validateUpiTransactionId,
} from '../../utils/formValidation';

const formPayQr = publicAsset('Ngo Images/Formpay.webp');

export type ApplicationFormType = 'intern' | 'volunteer';

const initialFormData = {
  name: '',
  collegeName: '',
  collegeAddress: '',
  contactNumber: '',
  dateOfBirth: '',
  gender: '',
  residentialAddress: '',
  presentEducation: '',
  startDate: '',
  endDate: '',
  aadharNumber: '',
  preferredActivity: '',
  TransactionID: '',
};

type ApplicationFormProps = {
  formType: ApplicationFormType;
};

const ApplicationForm: React.FC<ApplicationFormProps> = ({ formType }) => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [selectedImage, setSelectedImage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCollegeDropdown, setShowCollegeDropdown] = useState(false);
  const [isOtherCollege, setIsOtherCollege] = useState(false);

  const filteredColleges = indianColleges.filter((college) =>
    college.toLowerCase().includes(formData.collegeName.toLowerCase())
  );

  const sortedColleges = [...filteredColleges].sort((a, b) => {
    const query = formData.collegeName.toLowerCase();
    const aStarts = a.toLowerCase().startsWith(query) ? -1 : 1;
    const bStarts = b.toLowerCase().startsWith(query) ? -1 : 1;
    if (aStarts !== bStarts) return aStarts - bStarts;
    return a.toLowerCase().localeCompare(b.toLowerCase());
  });

  const normalizedTransactionId = formData.TransactionID.trim();
  const isTransactionIdValid = validateUpiTransactionId(normalizedTransactionId);
  const transactionIdError =
    errors.TransactionID ||
    (normalizedTransactionId && !isTransactionIdValid
      ? 'Please enter a valid 12-digit UPI Transaction ID'
      : '');

  const inputClass = (field: string) =>
    `form-input ${errors[field] ? 'form-input-error' : ''}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.contactNumber.trim()) {
      newErrors.contactNumber = 'Contact number is required';
    } else if (!isValidPhone(formData.contactNumber)) {
      newErrors.contactNumber = 'Contact number must be exactly 10 digits';
    }
    if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Please select your gender';
    if (!formData.residentialAddress.trim()) {
      newErrors.residentialAddress = 'Residential address is required';
    }
    if (!formData.aadharNumber.trim()) {
      newErrors.aadharNumber = 'Aadhar number is required';
    } else if (!isValidAadhar(formData.aadharNumber)) {
      newErrors.aadharNumber = 'Aadhar number must be exactly 12 digits';
    }
    if (!formData.TransactionID.trim()) {
      newErrors.TransactionID = 'Transaction ID is required';
    } else if (!isTransactionIdValid) {
      newErrors.TransactionID = 'Please enter a valid 12-digit UPI Transaction ID';
    }

    if (formType === 'intern') {
      if (!formData.collegeName.trim()) newErrors.collegeName = 'College name is required';
      if (!formData.collegeAddress.trim()) newErrors.collegeAddress = 'College address is required';
      if (!formData.presentEducation.trim()) {
        newErrors.presentEducation = 'Present education is required';
      }
      if (!formData.startDate) newErrors.startDate = 'Start date is required';
      if (!formData.endDate) newErrors.endDate = 'End date is required';
      if (formData.startDate && formData.endDate && formData.startDate > formData.endDate) {
        newErrors.endDate = 'End date must be on or after the start date';
      }
    }

    if (formType === 'volunteer' && !formData.preferredActivity) {
      newErrors.preferredActivity = 'Please select a preferred activity';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      showError('Please fix the highlighted fields before submitting.');
      return;
    }

    setIsSubmitting(true);

    try {
      const result = await submitApplication({
        formType: formType === 'intern' ? 'Internship' : 'Volunteer',
        ...formData,
        contactNumber: digitsOnly(formData.contactNumber),
        aadharNumber: digitsOnly(formData.aadharNumber),
        TransactionID: normalizedTransactionId,
      });

      showSuccess(
        `${formType === 'intern' ? 'Internship' : 'Volunteer'} application submitted successfully!`
      );

      if (result.emailSent === false) {
        showWarning(
          'Form saved, but the notification email could not be sent. Please restart the backend or check SMTP settings.'
        );
      }
      setFormData(initialFormData);
      setErrors({});
      setIsOtherCollege(false);
    } catch (error) {
      if (error instanceof ApiError) {
        if (Object.keys(error.errors).length > 0) {
          setErrors(error.errors);
        }
        showError(error.message);
      } else {
        showError('Failed to submit application. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {isSubmitting && <LoadingOverlay message="Submitting your application..." />}

      <motion.form
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        onSubmit={handleSubmit}
        className="form-card"
        noValidate
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-neutral-900">
            {formType === 'intern' ? 'Internship Application' : 'Volunteer Application'}
          </h2>
          <p className="text-neutral-500 text-sm mt-1">Fields marked with * are required</p>
        </div>

        <h3 className="form-section-title flex items-center gap-2">
          <User className="h-5 w-5 text-primary-500" />
          Personal Details
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <FormField label="Full Name" htmlFor="name" icon={<User className="h-4 w-4" />} error={errors.name} required>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={inputClass('name')}
              placeholder="Enter your full name"
            />
          </FormField>

          <FormField
            label="Contact Number"
            htmlFor="contactNumber"
            icon={<Phone className="h-4 w-4" />}
            error={errors.contactNumber}
            required
          >
            <input
              id="contactNumber"
              type="tel"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              inputMode="numeric"
              maxLength={10}
              className={inputClass('contactNumber')}
              placeholder="10-digit mobile number"
            />
          </FormField>

          <FormField
            label="Date of Birth"
            htmlFor="dateOfBirth"
            icon={<Calendar className="h-4 w-4" />}
            error={errors.dateOfBirth}
            required
          >
            <input
              id="dateOfBirth"
              type="date"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className={inputClass('dateOfBirth')}
            />
          </FormField>

          <FormField label="Gender" htmlFor="gender" icon={<User className="h-4 w-4" />} error={errors.gender} required>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              className={`form-select ${errors.gender ? 'form-input-error' : ''}`}
            >
              <option value="">Select gender</option>
              <option value="Female">Female</option>
              <option value="Male">Male</option>
            </select>
          </FormField>
        </div>

        <FormField
          label="Residential Address"
          htmlFor="residentialAddress"
          icon={<Home className="h-4 w-4" />}
          error={errors.residentialAddress}
          required
        >
          <textarea
            id="residentialAddress"
            name="residentialAddress"
            value={formData.residentialAddress}
            onChange={handleChange}
            className={`form-textarea ${errors.residentialAddress ? 'form-input-error' : ''}`}
            placeholder="Enter your complete residential address"
            rows={3}
          />
        </FormField>

        <FormField
          label="Aadhar Number"
          htmlFor="aadharNumber"
          icon={<User className="h-4 w-4" />}
          error={errors.aadharNumber}
          required
          hint="12-digit Aadhar number without spaces"
        >
          <input
            id="aadharNumber"
            type="text"
            name="aadharNumber"
            value={formData.aadharNumber}
            onChange={handleChange}
            inputMode="numeric"
            maxLength={12}
            className={inputClass('aadharNumber')}
            placeholder="123456789012"
          />
        </FormField>

        {formType === 'intern' && (
          <>
            <h3 className="form-section-title flex items-center gap-2 mt-8">
              <GraduationCap className="h-5 w-5 text-primary-500" />
              Education & Internship
            </h3>

            <FormField label="College Name" error={errors.collegeName} required>
              {isOtherCollege ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={handleChange}
                    className={`form-input flex-1 ${errors.collegeName ? 'form-input-error' : ''}`}
                    placeholder="Enter college name"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setIsOtherCollege(false);
                      setFormData({ ...formData, collegeName: '' });
                    }}
                    className="px-4 py-2 text-sm rounded-xl border border-neutral-200 text-neutral-600 hover:bg-neutral-50"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <input
                    type="text"
                    name="collegeName"
                    value={formData.collegeName}
                    onChange={(e) => {
                      handleChange(e);
                      setShowCollegeDropdown(true);
                    }}
                    onFocus={() => setShowCollegeDropdown(true)}
                    onBlur={() => setTimeout(() => setShowCollegeDropdown(false), 200)}
                    className={inputClass('collegeName')}
                    placeholder="Search your college..."
                    autoComplete="off"
                  />
                  {showCollegeDropdown && (
                    <ul className="absolute z-20 w-full mt-1 bg-white border border-neutral-200 rounded-xl shadow-lg max-h-52 overflow-y-auto">
                      {sortedColleges.map((college, idx) => (
                        <li
                          key={idx}
                          className="px-4 py-3 hover:bg-primary-50 cursor-pointer text-sm text-neutral-700"
                          onMouseDown={() => {
                            setFormData({ ...formData, collegeName: college });
                            setShowCollegeDropdown(false);
                          }}
                        >
                          {college}
                        </li>
                      ))}
                      <li
                        className="px-4 py-3 hover:bg-primary-50 cursor-pointer text-sm text-primary-600 font-medium border-t"
                        onMouseDown={() => {
                          setIsOtherCollege(true);
                          setFormData({ ...formData, collegeName: '' });
                          setShowCollegeDropdown(false);
                        }}
                      >
                        Other (enter manually)
                      </li>
                    </ul>
                  )}
                </div>
              )}
            </FormField>

            <FormField
              label="College Address"
              htmlFor="collegeAddress"
              icon={<MapPin className="h-4 w-4" />}
              error={errors.collegeAddress}
              required
            >
              <textarea
                id="collegeAddress"
                name="collegeAddress"
                value={formData.collegeAddress}
                onChange={handleChange}
                className={`form-textarea ${errors.collegeAddress ? 'form-input-error' : ''}`}
                placeholder="Enter college address"
                rows={2}
              />
            </FormField>

            <FormField
              label="Present Education"
              htmlFor="presentEducation"
              icon={<Book className="h-4 w-4" />}
              error={errors.presentEducation}
              required
            >
              <input
                id="presentEducation"
                type="text"
                name="presentEducation"
                value={formData.presentEducation}
                onChange={handleChange}
                className={inputClass('presentEducation')}
                placeholder="e.g. B.Tech 3rd Year"
              />
            </FormField>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
              <FormField
                label="Internship Start Date"
                htmlFor="startDate"
                icon={<Calendar className="h-4 w-4" />}
                error={errors.startDate}
                required
              >
                <input
                  id="startDate"
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleChange}
                  className={inputClass('startDate')}
                />
              </FormField>
              <FormField
                label="Internship End Date"
                htmlFor="endDate"
                icon={<Calendar className="h-4 w-4" />}
                error={errors.endDate}
                required
              >
                <input
                  id="endDate"
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleChange}
                  className={inputClass('endDate')}
                />
              </FormField>
            </div>
          </>
        )}

        {formType === 'volunteer' && (
          <>
            <h3 className="form-section-title flex items-center gap-2 mt-8">
              <UserPlus className="h-5 w-5 text-primary-500" />
              Volunteer Preference
            </h3>

            <FormField
              label="Preferred Activity"
              htmlFor="preferredActivity"
              error={errors.preferredActivity}
              required
            >
              <select
                id="preferredActivity"
                name="preferredActivity"
                value={formData.preferredActivity}
                onChange={handleChange}
                className={`form-select ${errors.preferredActivity ? 'form-input-error' : ''}`}
              >
                <option value="">Select an activity</option>
                <option value="Teaching">Teaching</option>
                <option value="Event Organization">Event Organization</option>
                <option value="Community Outreach">Community Outreach</option>
              </select>
            </FormField>
          </>
        )}

        <h3 className="form-section-title flex items-center gap-2 mt-8">
          <CreditCard className="h-5 w-5 text-primary-500" />
          Form Fee Payment
        </h3>

        <div className="bg-primary-50 border border-primary-100 rounded-xl p-5 mb-5 text-center">
          <p className="text-sm text-neutral-700 mb-4">
            Pay <strong>₹100</strong> form fee via the QR below, then enter your UPI Transaction ID.
          </p>
          <button type="button" onClick={() => setSelectedImage(formPayQr)} className="inline-block">
            <img
              src={formPayQr}
              alt="Payment QR"
              className="w-28 h-28 sm:w-32 sm:h-32 object-cover rounded-xl border-2 border-white shadow-md hover:scale-105 transition-transform"
            />
          </button>
          <p className="text-xs text-neutral-500 mt-2">Tap QR to enlarge</p>
        </div>

        <FormField
          label="UPI Transaction ID"
          htmlFor="TransactionID"
          error={transactionIdError}
          required
          hint="12-digit ID from your payment app"
        >
          <input
            id="TransactionID"
            type="text"
            name="TransactionID"
            value={formData.TransactionID}
            onChange={handleChange}
            inputMode="numeric"
            maxLength={12}
            className={inputClass('TransactionID')}
            placeholder="123456789012"
          />
        </FormField>

        <SubmitButton
          loading={isSubmitting}
          loadingText="Submitting Application..."
          icon={<UserPlus className="h-5 w-5" />}
          disabled={Boolean(normalizedTransactionId && !isTransactionIdValid)}
          className="mt-4"
        >
          Submit Application
        </SubmitButton>
      </motion.form>

      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage('')}
        >
          <div className="relative bg-white p-4 rounded-2xl max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setSelectedImage('')}
              className="absolute -top-3 -right-3 bg-white rounded-full p-1.5 shadow-lg text-neutral-700 hover:text-neutral-900"
            >
              <X className="h-5 w-5" />
            </button>
            <img src={selectedImage} alt="Payment QR enlarged" className="w-full rounded-xl" />
          </div>
        </div>
      )}
    </>
  );
};

export default ApplicationForm;
