import os
import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

def send_email(to_email, subject, html_body):
    """
    Sends an email using Gmail SMTP with App Password authentication.
    """
    from_email = os.getenv('GMAIL_USER')
    app_password = os.getenv('GMAIL_APP_PASSWORD')
    
    if not from_email or not app_password:
        raise ValueError("GMAIL_USER and GMAIL_APP_PASSWORD must be set in .env file")
    
    # Remove spaces from app password if any
    app_password = app_password.replace(' ', '')
    
    msg = MIMEMultipart('alternative')
    msg['From'] = from_email
    msg['To'] = to_email
    msg['Subject'] = subject
    
    # Attach both plain text and HTML versions
    text_part = MIMEText(html_body, 'plain')
    html_part = MIMEText(html_body, 'html')
    
    msg.attach(text_part)
    msg.attach(html_part)
    
    try:
        server = smtplib.SMTP('smtp.gmail.com', 587)
        server.starttls()
        server.login(from_email, app_password)
        text = msg.as_string()
        server.sendmail(from_email, to_email, text)
        server.quit()
        print(f"Email sent successfully to {to_email}")
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        raise e

@app.route('/api/send-bill', methods=['POST'])
def send_bill():
    data = request.json
    purchase = data.get('purchase')
    customer_email = data.get('customerEmail')
    
    if not customer_email:
        return jsonify({'error': 'No email address provided'}), 400
    
    if not purchase:
        return jsonify({'error': 'No purchase data provided'}), 400
    
    # Create HTML email body
    html_body = f"""
    <html>
    <body>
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
                        <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">{purchase.get('name')} - {purchase.get('age')}y {purchase.get('gender')}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Medicine</td>
                        <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">{purchase.get('medicine')} ({purchase.get('type')})</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Quantity</td>
                        <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">{purchase.get('qty')} units</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Unit Price</td>
                        <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">Rs. {purchase.get('unit_price')}</td>
                    </tr>
                    <tr>
                        <td style="padding: 8px 0; color: #616161; border-bottom: 1px solid #e0e0e0;">Date</td>
                        <td style="padding: 8px 0; color: #212121; font-weight: 600; border-bottom: 1px solid #e0e0e0;">{purchase.get('date')}</td>
                    </tr>
                </table>
                
                <div style="background: #E3F2FD; padding: 15px; border-radius: 8px; text-align: center; margin-top: 15px;">
                    <span style="color: #1A237E; font-weight: 700; font-size: 16px;">Total Amount</span>
                    <br>
                    <span style="color: #1976D2; font-weight: 800; font-size: 28px;">Rs. {purchase.get('total')}</span>
                </div>
            </div>
            
            <div style="background: #424242; padding: 15px; border-radius: 0 0 10px 10px; text-align: center;">
                <p style="color: white; margin: 0; font-size: 12px;">Thank you for choosing MedFlow Pharmacy!</p>
                <p style="color: rgba(255,255,255,0.6); margin: 5px 0 0 0; font-size: 11px;">Generated on {purchase.get('date')}</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    subject = f"MedFlow Bill - Invoice #{purchase.get('no')} - Rs. {purchase.get('total')}"
    
    try:
        send_email(customer_email, subject, html_body)
        return jsonify({'success': True, 'message': 'Bill sent successfully!'})
    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    print("Starting Python email server on port 3001...")
    app.run(port=3001, debug=True)
