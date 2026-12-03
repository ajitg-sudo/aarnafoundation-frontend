import { GoogleSpreadsheet } from 'google-spreadsheet';
import { JWT } from 'google-auth-library';
import nodemailer from 'nodemailer';

const DEFAULT_SPREADSHEET_ID = '1tSMV1Q_rjLj4uj3hcjD8SnYppEtDoSX6Kl39B4i554M';
const DEFAULT_NOTIFICATION_EMAIL = 'aarnafoundation01@gmail.com';
const UPI_TRANSACTION_ID_REGEX = /^\d{12}$/;

function createConfigurationError(message) {
  const error = new Error(message);
  error.statusCode = 500;
  return error;
}

function createValidationError(message) {
  const error = new Error(message);
  error.statusCode = 400;
  return error;
}

function normalizeTransactionId(value) {
  return String(value || '').trim();
}

function validateUpiTransactionId(value) {
  const transactionId = normalizeTransactionId(value);

  if (!UPI_TRANSACTION_ID_REGEX.test(transactionId)) {
    throw createValidationError('Please enter a valid 12-digit UPI Transaction ID.');
  }

  return transactionId;
}

function getRequiredEnv(name) {
  const value = process.env[name];

  if (!value) {
    throw createConfigurationError(`${name} is not configured on the server.`);
  }

  return value;
}

function getSpreadsheetClient() {
  const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID || DEFAULT_SPREADSHEET_ID;
  const email = getRequiredEnv('GOOGLE_SERVICE_ACCOUNT_EMAIL');
  const privateKey = getRequiredEnv('GOOGLE_PRIVATE_KEY').replace(/\\n/g, '\n');

  const auth = new JWT({
    email,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });

  return new GoogleSpreadsheet(spreadsheetId, auth);
}

function getNotificationRecipient() {
  return process.env.NOTIFICATION_EMAIL || process.env.EMAIL_USER || DEFAULT_NOTIFICATION_EMAIL;
}

function getMailer() {
  const emailUser = process.env.EMAIL_USER;
  const emailPass = process.env.EMAIL_PASS;

  if (!emailUser || !emailPass) {
    return null;
  }

  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: emailUser,
      pass: emailPass,
    },
  });
}

async function sendNotificationEmail({ subject, html }) {
  const transporter = getMailer();

  if (!transporter) {
    console.warn('Email credentials are missing. Skipping notification email.');
    return { sent: false };
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: getNotificationRecipient(),
      subject,
      html,
    });

    return { sent: true };
  } catch (error) {
    console.error('Failed to dispatch notification email:', error);
    return { sent: false, error: error.message };
  }
}

function buildApplicationRow(formData) {
  return {
    Type: formData.formType || '',
    Name: formData.name || '',
    Contact: formData.contactNumber || '',
    DOB: formData.dateOfBirth || '',
    Gender: formData.gender || '',
    Address: formData.residentialAddress || '',
    'Selected College': formData.collegeName || '',
    Education: formData.presentEducation || '',
    'Start Date': formData.startDate || '',
    'End Date': formData.endDate || '',
    Aadhar: formData.aadharNumber || '',
    Activity: formData.preferredActivity || '',
    'Transaction ID': formData.TransactionID || '',
    'Submitted At': new Date().toISOString(),
  };
}

function buildDonationRow(donationData) {
  const items = Array.isArray(donationData.items) ? donationData.items : [];

  return {
    Type: donationData.type === 'monetary' ? 'Monetary' : 'In-Kind',
    Name: `${donationData.firstName || ''} ${donationData.lastName || ''}`.trim(),
    Email: donationData.email || '',
    Phone: donationData.phone || '',
    Address: donationData.address || '',
    Amount: donationData.type === 'monetary' ? donationData.amount : '',
    'Fund/Items':
      donationData.type === 'monetary'
        ? donationData.fund || ''
        : items
            .map((item) => `${item.quantity || ''} x ${item.itemName || ''}`.trim())
            .filter(Boolean)
            .join(', '),
    'Transaction ID': donationData.transactionId || '',
    'Submitted At': new Date().toISOString(),
  };
}

function buildApplicationEmail(formData) {
  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #00af91;">New Application Received!</h2>
      <hr/>
      <p><strong>Name:</strong> ${formData.name || ''}</p>
      <p><strong>Contact:</strong> ${formData.contactNumber || ''}</p>
      <p><strong>DOB:</strong> ${formData.dateOfBirth || ''}</p>
      <p><strong>Gender:</strong> ${formData.gender || ''}</p>
      <p><strong>Address:</strong> ${formData.residentialAddress || ''}</p>
      <p><strong>Selected College:</strong> ${formData.collegeName || ''}</p>
      <p><strong>Education:</strong> ${formData.presentEducation || ''}</p>
      <p><strong>Start Date:</strong> ${formData.startDate || ''}</p>
      <p><strong>End Date:</strong> ${formData.endDate || ''}</p>
      <p><strong>Aadhar:</strong> ${formData.aadharNumber || ''}</p>
      <p><strong>Activity:</strong> ${formData.preferredActivity || ''}</p>
      <p><strong>Transaction ID:</strong> ${formData.TransactionID || ''}</p>
      <hr/>
      <p style="font-size: 12px; color: #888;">This email was securely and automatically dispatched by Aarna Foundation's server.</p>
    </div>
  `;
}

function buildDonationEmail(rowData, donationData) {
  const isMonetary = donationData.type === 'monetary';

  return `
    <div style="font-family: Arial, sans-serif; padding: 20px; color: #333;">
      <h2 style="color: #00af91;">New Donation Received!</h2>
      <hr/>
      <p><strong>Name:</strong> ${rowData.Name}</p>
      <p><strong>Email:</strong> ${rowData.Email}</p>
      <p><strong>Phone:</strong> ${rowData.Phone}</p>
      <p><strong>Address:</strong> ${rowData.Address}</p>
      <p><strong>Donation Type:</strong> ${rowData.Type}</p>
      ${
        isMonetary
          ? `
      <p><strong>Amount:</strong> Rs. ${rowData.Amount}</p>
      <p><strong>Fund:</strong> ${rowData['Fund/Items']}</p>
      <p><strong>Transaction ID:</strong> ${rowData['Transaction ID']}</p>
      `
          : `
      <p><strong>Items Donated:</strong> ${rowData['Fund/Items']}</p>
      `
      }
      <hr/>
      <p style="font-size: 12px; color: #888;">This email was securely and automatically dispatched by Aarna Foundation's server.</p>
    </div>
  `;
}

export function getHealthStatus() {
  return {
    status: 'ok',
    server: 'Aarna Foundation Backend API',
    storageConfigured: Boolean(
      process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL && process.env.GOOGLE_PRIVATE_KEY
    ),
    emailConfigured: Boolean(process.env.EMAIL_USER && process.env.EMAIL_PASS),
  };
}

export async function submitFormSubmission(formData) {
  formData.TransactionID = validateUpiTransactionId(formData.TransactionID);

  const doc = getSpreadsheetClient();
  await doc.loadInfo();

  const sheet = doc.sheetsByIndex[0];

  if (!sheet) {
    throw createConfigurationError('No worksheet was found in the configured Google Sheet.');
  }

  const rowData = buildApplicationRow(formData);
  await sheet.addRow(rowData);

  const applicationType =
    formData.formType === 'Internship' ? 'Internship' : 'Volunteer';

  const emailResult = await sendNotificationEmail({
    subject: `New ${applicationType} Application: ${formData.name || 'Unknown applicant'}`,
    html: buildApplicationEmail(formData),
  });

  return {
    success: true,
    message: 'Application securely saved to Google Sheets!',
    emailSent: emailResult.sent,
  };
}

export async function submitDonationSubmission(donationData) {
  if (donationData.type === 'monetary') {
    donationData.transactionId = validateUpiTransactionId(donationData.transactionId);
  }

  const doc = getSpreadsheetClient();
  await doc.loadInfo();

  let sheet = doc.sheetsByTitle.Donations;

  if (!sheet) {
    sheet = await doc.addSheet({
      title: 'Donations',
      headerValues: [
        'Type',
        'Name',
        'Email',
        'Phone',
        'Address',
        'Amount',
        'Fund/Items',
        'Transaction ID',
        'Submitted At',
      ],
    });
  }

  const rowData = buildDonationRow(donationData);
  await sheet.addRow(rowData);

  const emailResult = await sendNotificationEmail({
    subject: `New ${rowData.Type} Donation Received`,
    html: buildDonationEmail(rowData, donationData),
  });

  return {
    success: true,
    message: 'Donation securely saved to Google Sheets!',
    emailSent: emailResult.sent,
  };
}
