import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Heart,
  BookOpen,
  Activity,
  Users,
  Home,
  CheckCircle,
  Apple,
  Plus,
  Trash2,
  ArrowLeft,
  Gift,
} from 'lucide-react';
import { ApiError, submitDonation } from '../../api/submissions';
import FormField from '../ui/FormField';
import SubmitButton from '../ui/SubmitButton';
import LoadingOverlay from '../ui/LoadingOverlay';
import { showError, showSuccess, showWarning } from '../../lib/toast';
import { publicAsset } from '../../lib/publicAssets';
import type { FormErrors, InKindItem } from '../../types/forms';
import SevaSankalpPicker from './SevaSankalpPicker';
import PageHero from '../about/PageHero';
import {
  digitsOnly,
  isValidEmail,
  isValidPhone,
  parsePositiveInteger,
  validateMonetaryTransactionId,
} from '../../utils/formValidation';

export type DonationFormType = 'monetary' | 'in-kind';

const donateQr = publicAsset('Ngo Images/Donate now.webp');

const initialUserDetails = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  address: '',
  transactionId: '',
  paymentMethod: 'UPI/IMPS',
};

const initialInKindItem: InKindItem = { itemName: '', quantity: '', description: '' };

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const fundOptions = [
  { id: 'general', name: 'General Fund', icon: <Heart className="h-6 w-6" />, description: 'Support all our initiatives based on current needs' },
  { id: 'Vidyadaan', name: 'Vidya Daan', icon: <BookOpen className="h-6 w-6" />, description: 'Education that lasts a lifetime' },
  { id: 'Jeevan Daan', name: 'Jeevan Daan', icon: <Activity className="h-6 w-6" />, description: 'Health, dignity and warmth' },
  { id: 'women', name: 'Women Empowerment', icon: <Users className="h-6 w-6" />, description: 'Support women through skills training and resources' },
  { id: 'Anndaan', name: 'Anna Daan', icon: <Apple className="h-6 w-6" />, description: 'Fighting hunger, nourishing hope' },
  { id: 'rural', name: 'Rural Development', icon: <Home className="h-6 w-6" />, description: 'Help build infrastructure in rural communities' },
];

type DonationFormProps = {
  donationType: DonationFormType;
};

const DonationForm: React.FC<DonationFormProps> = ({ donationType }) => {
  const [donationAmount, setDonationAmount] = useState('');
  const [customAmount, setCustomAmount] = useState('');
  const [fund, setFund] = useState('general');
  const [paymentStep, setPaymentStep] = useState(1);
  const [isComplete, setIsComplete] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [inKindItems, setInKindItems] = useState<InKindItem[]>([{ ...initialInKindItem }]);
  const [userDetails, setUserDetails] = useState(initialUserDetails);
  const [errors, setErrors] = useState<FormErrors>({});

  const normalizedTransactionId = userDetails.transactionId.trim();
  const isUpiImps = userDetails.paymentMethod === 'UPI/IMPS';
  const isTransactionIdValid = normalizedTransactionId
    ? validateMonetaryTransactionId(normalizedTransactionId, userDetails.paymentMethod)
    : false;

  const transactionIdError =
    errors.transactionId ||
    (normalizedTransactionId && !isTransactionIdValid
      ? isUpiImps
        ? 'Enter a valid 12-digit UPI/IMPS Transaction ID'
        : 'Enter a valid 16–22 character NEFT/RTGS Transaction ID'
      : '');

  const inputClass = (field: string) =>
    `form-input ${errors[field] ? 'form-input-error' : ''}`;

  const getAmount = () => {
    const amount = donationAmount === 'custom' ? parseInt(customAmount, 10) : parseInt(donationAmount, 10);
    return Number.isFinite(amount) && amount > 0 ? amount : null;
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setDonationAmount('custom');
    if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
  };

  const handleInKindItemChange = (index: number, field: keyof InKindItem, value: string) => {
    const updated = [...inKindItems];
    updated[index] = { ...updated[index], [field]: value };
    setInKindItems(updated);
    const errorKey = `items.${index}.${field}`;
    if (errors[errorKey]) setErrors((prev) => ({ ...prev, [errorKey]: '' }));
  };

  const handleUserDetailsChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { id, value } = e.target;
    setUserDetails({ ...userDetails, [id]: value });
    if (errors[id]) setErrors((prev) => ({ ...prev, [id]: '' }));
  };

  const addInKindItem = () => setInKindItems([...inKindItems, { ...initialInKindItem }]);

  const removeInKindItem = (index: number) => {
    if (inKindItems.length > 1) {
      setInKindItems(inKindItems.filter((_, i) => i !== index));
    }
  };

  const validateMonetaryStep1 = () => {
    const newErrors: FormErrors = {};
    if (!getAmount()) newErrors.amount = 'Please select or enter a valid donation amount';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateMonetaryStep2 = () => {
    const newErrors: FormErrors = {};
    if (!userDetails.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidPhone(userDetails.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    if (!userDetails.transactionId.trim()) {
      newErrors.transactionId = 'Transaction ID is required';
    } else if (!isTransactionIdValid) {
      newErrors.transactionId = transactionIdError;
    }
    if (userDetails.email && !isValidEmail(userDetails.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const validateInKind = () => {
    const newErrors: FormErrors = {};
    if (!userDetails.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!userDetails.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!userDetails.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!isValidEmail(userDetails.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!userDetails.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!isValidPhone(userDetails.phone)) {
      newErrors.phone = 'Phone number must be exactly 10 digits';
    }
    if (!userDetails.address.trim()) newErrors.address = 'Address is required';

    inKindItems.forEach((item, index) => {
      if (!item.itemName.trim()) newErrors[`items.${index}.itemName`] = 'Item name is required';
      if (!parsePositiveInteger(item.quantity)) {
        newErrors[`items.${index}.quantity`] = 'Enter a valid quantity (min 1)';
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleDonationSubmit = async (payload: Parameters<typeof submitDonation>[0]) => {
    setIsSubmitting(true);
    try {
      const result = await submitDonation(payload);
      showSuccess('Thank you! Your donation has been recorded successfully.');

      if (result.emailSent === false) {
        showWarning('Donation saved, but the notification email could not be sent. Please check SMTP settings.');
      }
      setIsComplete(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (error) {
      if (error instanceof ApiError) {
        if (Object.keys(error.errors).length > 0) setErrors(error.errors);
        showError(error.message);
      } else {
        showError('Failed to process donation. Please try again.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNextStep = () => {
    if (donationType === 'monetary' && paymentStep === 1) {
      if (!validateMonetaryStep1()) {
        showError('Please select a donation amount to continue.');
        return;
      }
      setPaymentStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (donationType === 'in-kind') {
      if (!validateInKind()) {
        showError('Please fix the highlighted fields before submitting.');
        return;
      }
      handleDonationSubmit({
        type: 'in-kind',
        items: inKindItems,
        firstName: userDetails.firstName.trim(),
        lastName: userDetails.lastName.trim(),
        email: userDetails.email.trim(),
        phone: digitsOnly(userDetails.phone),
        address: userDetails.address.trim(),
      });
    }
  };

  const confirmDonation = () => {
    if (!validateMonetaryStep2()) {
      showError('Please fix the highlighted fields before confirming.');
      return;
    }

    const amount = getAmount();
    if (!amount) {
      showError('Please enter a valid donation amount.');
      return;
    }

    handleDonationSubmit({
      type: 'monetary',
      amount,
      fund: fundOptions.find((o) => o.id === fund)?.name || fund,
      phone: digitsOnly(userDetails.phone),
      transactionId: normalizedTransactionId,
      paymentMethod: userDetails.paymentMethod,
      firstName: userDetails.firstName.trim() || 'Anonymous',
      lastName: userDetails.lastName.trim(),
      email: userDetails.email.trim() || 'N/A',
      address: userDetails.address.trim(),
    });
  };

  const handleReset = () => {
    setPaymentStep(1);
    setDonationAmount('');
    setCustomAmount('');
    setFund('general');
    setInKindItems([{ ...initialInKindItem }]);
    setUserDetails(initialUserDetails);
    setIsComplete(false);
    setErrors({});
  };

  const displayAmount = donationAmount === 'custom' ? customAmount : donationAmount;
  const title =
    donationType === 'monetary' ? 'Monetary Donation' : 'In-Kind Donation';
  const subtitle =
    donationType === 'monetary'
      ? 'Choose a seva and see exactly what your gift pays for.'
      : 'Donate goods and supplies to communities in need.';

  return (
    <>
      {isSubmitting && <LoadingOverlay message="Processing your donation..." />}

      <PageHero
        title={isComplete ? 'Thank You!' : title}
        subtitle={isComplete ? 'Your generosity makes our work possible.' : subtitle}
      />

      <section className="section bg-neutral-50">
        <div className="container-custom">
          {isComplete ? (
            <motion.div className="max-w-2xl mx-auto form-card text-center" initial="hidden" animate="visible" variants={fadeIn}>
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-green-600" />
              </div>
              <h2 className="text-2xl font-semibold mb-3">Thank You for Your Donation!</h2>
              <p className="text-neutral-600 mb-8">
                Your generosity helps us continue creating sustainable change in communities across India.
              </p>

              <div className="bg-neutral-50 rounded-xl border border-neutral-200 p-6 mb-8 text-left space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-neutral-500">Donor</span>
                  <span className="font-medium text-right">{userDetails.firstName} {userDetails.lastName}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-neutral-500">Phone</span>
                  <span className="font-medium">{userDetails.phone}</span>
                </div>
                {donationType === 'monetary' ? (
                  <>
                    <div className="flex justify-between gap-4">
                      <span className="text-neutral-500">Amount</span>
                      <span className="font-medium text-primary-600">₹{displayAmount}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-neutral-500">Fund</span>
                      <span className="font-medium">{fundOptions.find((o) => o.id === fund)?.name}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-neutral-500">Transaction ID</span>
                      <span className="font-medium font-mono text-xs">{normalizedTransactionId}</span>
                    </div>
                  </>
                ) : (
                  <div>
                    <span className="text-neutral-500 block mb-2">Items Donated</span>
                    {inKindItems.map((item, idx) => (
                      <div key={idx} className="font-medium">{item.quantity} × {item.itemName}</div>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-3">
                <button onClick={handleReset} className="btn btn-primary px-8">Make Another Donation</button>
                <Link to="/" className="btn btn-outline px-8">Return to Home</Link>
              </div>
            </motion.div>
          ) : (
            <div className={donationType === 'monetary' ? 'max-w-5xl mx-auto' : 'max-w-4xl mx-auto'}>
              {donationType === 'monetary' && (
                <div className="mb-8">
                  <div className="flex justify-between mb-2 text-sm">
                    <span className={paymentStep >= 1 ? 'text-primary-600 font-medium' : 'text-neutral-400'}>Donation Details</span>
                    <span className={paymentStep >= 2 ? 'text-primary-600 font-medium' : 'text-neutral-400'}>Payment</span>
                  </div>
                  <div className="h-2 bg-neutral-200 rounded-full overflow-hidden">
                    <div className="h-full bg-primary-500 rounded-full transition-all duration-500" style={{ width: `${(paymentStep / 2) * 100}%` }} />
                  </div>
                </div>
              )}

              {paymentStep === 1 && (
                <motion.div initial="hidden" animate="visible" variants={fadeIn} className="form-card">
                  {donationType === 'in-kind' && (
                    <h2 className="text-2xl font-semibold mb-6 text-center">Donate Goods & Supplies</h2>
                  )}

                  {donationType === 'monetary' && (
                    <SevaSankalpPicker
                      onBecomeStarDonor={() => {
                        setCustomAmount('51000');
                        setDonationAmount('custom');
                        if (errors.amount) setErrors((prev) => ({ ...prev, amount: '' }));
                        window.requestAnimationFrame(() => {
                          const amountField = document.getElementById('donation-amount');
                          amountField?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                          if (amountField instanceof HTMLInputElement) amountField.focus();
                        });
                      }}
                    />
                  )}

                  {donationType === 'in-kind' && (
                    <>
                      <h3 className="form-section-title flex items-center gap-2">
                        <Gift className="h-5 w-5 text-primary-500" />
                        Your Details
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                        <FormField label="First Name" htmlFor="firstName" error={errors.firstName} required>
                          <input id="firstName" type="text" value={userDetails.firstName} onChange={handleUserDetailsChange} className={inputClass('firstName')} />
                        </FormField>
                        <FormField label="Last Name" htmlFor="lastName" error={errors.lastName} required>
                          <input id="lastName" type="text" value={userDetails.lastName} onChange={handleUserDetailsChange} className={inputClass('lastName')} />
                        </FormField>
                        <FormField label="Email" htmlFor="email" error={errors.email} required>
                          <input id="email" type="email" value={userDetails.email} onChange={handleUserDetailsChange} className={inputClass('email')} />
                        </FormField>
                        <FormField label="Phone" htmlFor="phone" error={errors.phone} required>
                          <input id="phone" type="tel" value={userDetails.phone} onChange={handleUserDetailsChange} inputMode="numeric" maxLength={10} className={inputClass('phone')} placeholder="10-digit number" />
                        </FormField>
                      </div>
                      <FormField label="Address" htmlFor="address" error={errors.address} required>
                        <textarea id="address" value={userDetails.address} onChange={handleUserDetailsChange} className={`form-textarea ${errors.address ? 'form-input-error' : ''}`} rows={3} placeholder="Complete address" />
                      </FormField>

                      <h3 className="form-section-title mt-6">Items to Donate</h3>
                      {inKindItems.map((item, index) => (
                        <div key={index} className="mb-4 p-4 border border-neutral-200 rounded-xl bg-neutral-50/50">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-medium text-neutral-700">Item #{index + 1}</span>
                            {inKindItems.length > 1 && (
                              <button type="button" onClick={() => removeInKindItem(index)} className="text-red-500 hover:text-red-600 p-1">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            )}
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <FormField label="Item Name" error={errors[`items.${index}.itemName`]} required>
                              <input type="text" value={item.itemName} onChange={(e) => handleInKindItemChange(index, 'itemName', e.target.value)} className={`form-input ${errors[`items.${index}.itemName`] ? 'form-input-error' : ''}`} />
                            </FormField>
                            <FormField label="Quantity" error={errors[`items.${index}.quantity`]} required>
                              <input type="number" min="1" value={item.quantity} onChange={(e) => handleInKindItemChange(index, 'quantity', e.target.value)} className={`form-input ${errors[`items.${index}.quantity`] ? 'form-input-error' : ''}`} />
                            </FormField>
                          </div>
                          <FormField label="Description" className="mt-4 mb-0">
                            <textarea value={item.description} onChange={(e) => handleInKindItemChange(index, 'description', e.target.value)} className="form-textarea" rows={2} placeholder="Optional details" />
                          </FormField>
                        </div>
                      ))}
                      <button type="button" onClick={addInKindItem} className="flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium mb-6">
                        <Plus className="h-4 w-4 mr-1" /> Add Another Item
                      </button>
                    </>
                  )}

                  {donationType === 'monetary' && (
                    <div className="mb-8 mt-8 border-t border-neutral-200 pt-8">
                      <h3 className="text-lg font-semibold text-neutral-900 mb-1">Enter your donation amount</h3>
                      <p className="text-sm text-neutral-600 mb-4">
                        The seva guide above is for reference. Type the amount you want to give, then choose a cause.
                      </p>
                      <div className="relative mb-4">
                        <span className="absolute inset-y-0 left-4 flex items-center text-neutral-400">₹</span>
                        <input
                          id="donation-amount"
                          type="number"
                          min="1"
                          placeholder="Enter your own amount"
                          value={customAmount}
                          onChange={handleCustomAmountChange}
                          className={`form-input pl-8 ${errors.amount ? 'form-input-error' : ''}`}
                          aria-label="Enter your own amount"
                        />
                      </div>
                      {errors.amount && <p className="form-error mb-4">{errors.amount}</p>}
                      <h3 className="text-sm font-medium text-neutral-700 mb-3">Where should your gift go?</h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {fundOptions.map((option) => (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => setFund(option.id)}
                            className={`p-4 rounded-xl border-2 flex items-start gap-3 text-left transition-all ${
                              fund === option.id ? 'border-primary-500 bg-primary-50' : 'border-neutral-200 hover:border-primary-200'
                            }`}
                          >
                            <span className={fund === option.id ? 'text-primary-500' : 'text-neutral-400'}>{option.icon}</span>
                            <div>
                              <div className="font-medium text-sm">{option.name}</div>
                              <div className="text-xs text-neutral-500 mt-0.5">{option.description}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <SubmitButton
                    type="button"
                    onClick={handleNextStep}
                    loading={isSubmitting && donationType === 'in-kind'}
                    loadingText="Submitting Donation..."
                    disabled={donationType === 'monetary' && !donationAmount}
                    fullWidth
                  >
                    {donationType === 'monetary' ? 'Continue to Payment' : 'Submit In-Kind Donation'}
                  </SubmitButton>
                </motion.div>
              )}

              {paymentStep === 2 && donationType === 'monetary' && (
                <motion.div initial="hidden" animate="visible" variants={fadeIn} className="form-card">
                  <div className="flex items-center justify-between mb-6">
                    <button type="button" onClick={() => setPaymentStep(1)} className="flex items-center text-sm text-primary-600 hover:text-primary-700 font-medium">
                      <ArrowLeft className="h-4 w-4 mr-1" /> Back
                    </button>
                    <span className="bg-primary-50 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full">
                      ₹{displayAmount} donation
                    </span>
                  </div>

                  <h2 className="text-2xl font-semibold mb-6 text-center">Payment Information</h2>

                  <h3 className="form-section-title">Personal Details</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                    <FormField label="First Name" htmlFor="firstName">
                      <input id="firstName" type="text" value={userDetails.firstName} onChange={handleUserDetailsChange} className={inputClass('firstName')} placeholder="Optional" />
                    </FormField>
                    <FormField label="Last Name" htmlFor="lastName">
                      <input id="lastName" type="text" value={userDetails.lastName} onChange={handleUserDetailsChange} className={inputClass('lastName')} placeholder="Optional" />
                    </FormField>
                    <FormField label="Email" htmlFor="email" error={errors.email}>
                      <input id="email" type="email" value={userDetails.email} onChange={handleUserDetailsChange} className={inputClass('email')} placeholder="Optional" />
                    </FormField>
                    <FormField label="Phone" htmlFor="phone" error={errors.phone} required>
                      <input id="phone" type="tel" value={userDetails.phone} onChange={handleUserDetailsChange} inputMode="numeric" maxLength={10} className={inputClass('phone')} placeholder="10-digit number" />
                    </FormField>
                  </div>

                  <h3 className="form-section-title mt-6">Payment Confirmation</h3>
                  <div className="text-center mb-6">
                    <img src={donateQr} alt="Payment QR" className="w-full max-w-xs mx-auto rounded-xl shadow-md" />
                    <p className="text-sm text-neutral-500 mt-3">Scan the QR code and enter your transaction details below</p>
                  </div>

                  <div className="max-w-md mx-auto space-y-4">
                    <FormField label="Payment Method" htmlFor="paymentMethod" required>
                      <select id="paymentMethod" value={userDetails.paymentMethod} onChange={handleUserDetailsChange} className="form-select">
                        <option value="UPI/IMPS">UPI / IMPS</option>
                        <option value="NEFT/RTGS">NEFT / RTGS</option>
                      </select>
                    </FormField>
                    <FormField
                      label="Transaction ID"
                      htmlFor="transactionId"
                      error={transactionIdError}
                      required
                      hint={isUpiImps ? '12-digit UPI/IMPS ID' : '16–22 character NEFT/RTGS ID'}
                    >
                      <input
                        id="transactionId"
                        type="text"
                        value={userDetails.transactionId}
                        onChange={handleUserDetailsChange}
                        inputMode={isUpiImps ? 'numeric' : 'text'}
                        maxLength={isUpiImps ? 12 : 22}
                        className={inputClass('transactionId')}
                        placeholder={isUpiImps ? '123456789012' : 'Enter NEFT/RTGS reference'}
                      />
                    </FormField>
                  </div>

                  <SubmitButton
                    type="button"
                    onClick={confirmDonation}
                    loading={isSubmitting}
                    loadingText="Confirming Donation..."
                    disabled={Boolean(normalizedTransactionId && !isTransactionIdValid)}
                    className="mt-8"
                  >
                    Confirm Donation
                  </SubmitButton>
                </motion.div>
              )}
            </div>
          )}
        </div>
      </section>

      {donationType === 'in-kind' && (
      <section className="section bg-white">
        <div className="container-custom">
          <motion.div className="text-center max-w-3xl mx-auto mb-12" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
            <h2 className="mb-3">Your Donation Makes a Difference</h2>
            <p className="text-neutral-600">See how your contribution creates real impact in communities across India.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Educational Supplies', description: 'School supplies for 5 children for a month', image: publicAsset('Ngo Images/Vidyadaan.webp') },
              { title: 'Food Distribution', description: 'Provide food to those who need it most', image: publicAsset('Ngo Images/Food distribution.webp') },
              { title: 'Women Empowerment', description: 'Entrepreneurship support for 2 women', image: publicAsset('Ngo Images/Women empowerment.webp') },
            ].map((item, index) => (
              <motion.div key={index} className="card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn}>
                <img src={item.image} alt={item.title} className="w-full h-44 object-cover" loading="lazy" />
                <div className="p-5">
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-sm text-neutral-600">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}
    </>
  );
};

export default DonationForm;
