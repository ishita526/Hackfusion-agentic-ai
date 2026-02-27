const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Create transporter with SMTP settings
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER || 'ishitadzope1906@gmail.com',
    pass: process.env.EMAIL_PASS || 'vido mgov sljo kxaa'
  }
});

// Email endpoint
app.post('/api/send-bill', async (req, res) => {
  const { purchase, customerEmail } = req.body;
  
  if (!customerEmail) {
    return res.status(400).json({ error: 'No email address provided' });
  }

  const mailOptions = {
    from: process.env.EMAIL_USER || 'MedFlow Pharmacy <ishitadzope1906@gmail.com>',
    to: customerEmail,
    subject: `MedFlow Bill - Invoice #${purchase.no} - Rs. ${purchase.total}`,
    html: `
      <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background: linear-gradient(135deg, #0D47A1, #1976D2); padding: 20px; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0; font-size: 24px;">MedFlow Pharmacy</h1>
          <p style="color: rgba(255,255,255,0.8); margin: 5px 0 0 0;">Billing & Sales</p>
        </div>
        
        <div style="background: #f8f9fa; padding: 20px; border: 1px solid #e0e0e0;">
          <h2 style="color: #1A237E; margin-top: 0;">Purchase Summary</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin: 15px 0;">
            <tr>
              <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Patient</td>
              <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">${purchase.name} - ${purchase.age}y ${purchase.gender}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Medicine</td>
              <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">${purchase.medicine} (${purchase.type})</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Quantity</td>
              <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">${purchase.qty} units</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Unit Price</td>
              <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">Rs. ${purchase.unit_price}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Date</td>
              <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">${purchase.date}</td>
            </tr>
          </table>
          
          <div style="background: #E3F2FD; padding: 15px; border-radius: 8px; text-align: center; margin-top: 15px;">
            <span style="color: #1A237E; font-weight: 700; font-size: 16px;">Total Amount</span>
            <br>
            <span style="color: #1976D2; font-weight: 800; font-size: 28px;">Rs. ${purchase.total}</span>
          </div>
        </div>
        
        <div style="background: #424242; padding: 15px; border-radius: 0 0 10px 10px; text-align: center;">
          <p style="color: white; margin: 0; font-size: 12px;">Thank you for choosing MedFlow Pharmacy!</p>
          <p style="color: rgba(255,255,255,0.6); margin: 5px 0 0 0; font-size: 11px;">Generated on ${new Date().toLocaleDateString()}</p>
        </div>
      </div>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Email sent to ${customerEmail}`);
    res.json({ success: true, message: 'Bill sent successfully!' });
  } catch (error) {
    console.error('Error sending email:', error.message);
    // Return more detailed error information
    let errorMessage = 'Failed to send email';
    if (error.message.includes('Invalid login')) {
      errorMessage = 'Invalid email credentials. For Gmail, you need an App Password, not your regular password.';
    } else if (error.message.includes('ENOTFOUND')) {
      errorMessage = 'Could not connect to email server. Please check your network.';
    } else if (error.message.includes('EAUTH')) {
      errorMessage = 'Authentication failed. For Gmail, enable 2-Step Verification and create an App Password.';
    }
    res.status(500).json({ error: errorMessage, details: error.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
