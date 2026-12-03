import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  getHealthStatus,
  submitDonationSubmission,
  submitFormSubmission,
} from '../shared/submissions.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.post('/api/submit-form', async (req, res) => {
  try {
    const result = await submitFormSubmission(req.body);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error processing submission to Sheets:', error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: 'Server error processing the application: ' + error.message,
    });
  }
});

app.post('/api/submit-donation', async (req, res) => {
  try {
    const result = await submitDonationSubmission(req.body);
    res.status(200).json(result);
  } catch (error) {
    console.error('Error processing donation to Sheets:', error);
    res.status(error.statusCode || 500).json({
      success: false,
      message: 'Server error processing the donation: ' + error.message,
    });
  }
});

// Simple health check route
app.get('/api/health', (req, res) => {
  res.status(200).json(getHealthStatus());
});

// Serve frontend static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, '../dist')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../dist', 'index.html'));
  });
}

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
