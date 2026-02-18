# Gmail Setup Guide for Request Order Feature

This guide explains how to configure Gmail to send automated order request emails from your ProductAdd application.

## Why Gmail App Passwords?

Gmail requires **App Passwords** for applications that need to send emails on your behalf. Regular Gmail passwords won't work due to security restrictions. App Passwords are 16-character codes that give apps access to your Gmail account without exposing your actual password.

## Prerequisites

- A Gmail account
- Two-factor authentication (2FA) enabled on your Google account

## Step-by-Step Setup

### 1. Enable Two-Factor Authentication (if not already enabled)

1. Go to [Google Account Security](https://myaccount.google.com/security)
2. Under "How you sign in to Google", click on **2-Step Verification**
3. Follow the prompts to set up 2FA using your phone number or authenticator app

### 2. Generate Gmail App Password

1. Visit [Google App Passwords](https://myaccount.google.com/apppasswords)
   - Or go to Google Account → Security → 2-Step Verification → App passwords
2. You may need to sign in again
3. Under "Select app", choose **Mail**
4. Under "Select device", choose **Other (Custom name)**
5. Enter a name like `ProductAdd Server` or `Order Request System`
6. Click **Generate**
7. Google will display a 16-character password (e.g., `abcd efgh ijkl mnop`)
8. **Copy this password immediately** - you won't be able to see it again!

### 3. Configure Your `.env.local` File

Open `apps/server/.env.local` and add/update these variables:

```env
# Gmail Configuration
GMAIL_USER=your-email@gmail.com
GMAIL_APP_PASSWORD=abcdefghijklmnop  # Remove spaces from the generated password
CONTACT_EMAIL=your-email@gmail.com   # Where order requests will be sent
```

**Important:**
- Remove all spaces from the App Password (use `abcdefghijklmnop` instead of `abcd efgh ijkl mnop`)
- `GMAIL_USER` is the Gmail account that will send the emails
- `CONTACT_EMAIL` is where you want to receive order request notifications (can be the same or different)

### 4. Restart Your Server

After updating `.env.local`, restart your development server:

```bash
# Stop the current server (Ctrl+C)
pnpm dev
```

## Testing the Configuration

1. Start your application: `pnpm dev`
2. Open the website in your browser
3. Click "Request Order" on any product
4. Fill out and submit the form
5. Check the inbox of the email specified in `CONTACT_EMAIL`

## Troubleshooting

### Error: "Invalid login: 535-5.7.8 Username and Password not accepted"

**Solution:**
- Verify 2FA is enabled on your Google account
- Double-check that you're using an App Password, not your regular Gmail password
- Ensure there are no spaces in the App Password in `.env.local`
- Try generating a new App Password

### Error: "querySrv ECONNREFUSED"

**Solution:**
- This is a MongoDB connection error, not Gmail-related
- Check your `MONGO_URI` in `.env.local`
- Verify your MongoDB Atlas cluster is running

### Emails not being received

**Solution:**
- Check your spam/junk folder
- Verify `CONTACT_EMAIL` is correct in `.env.local`
- Check server console logs for error messages
- Test with a different email address

### Error: "Missing Gmail credentials"

**Solution:**
- Ensure all three environment variables are set: `GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_EMAIL`
- Restart the server after adding variables

## Security Best Practices

1. **Never commit `.env.local` to version control**
   - It's already in `.gitignore`, but double-check
   
2. **Revoke unused App Passwords**
   - Go to [App Passwords](https://myaccount.google.com/apppasswords)
   - Remove any passwords you're no longer using

3. **Use environment-specific credentials**
   - Use different App Passwords for development, staging, and production
   - This allows you to revoke access per environment

4. **Monitor your Gmail activity**
   - Regularly check [Recent Security Activity](https://myaccount.google.com/notifications)
   - Look for any suspicious sign-ins or app access

## Email Template

The system sends emails with the following format:

**Subject:** `Order Request: [Product Name] (qty: [quantity])`

**Body:**
```
New Order Request

Product: [Product Name] ([Product ID])
Name: [Customer Name]
Email: [Customer Email]
Phone: [Customer Phone or —]
Quantity: [Quantity]
Message:
[Customer Message or —]

---
Sent from ProductAdd app
```

## Production Deployment

For production environments:

1. **Use environment variables** provided by your hosting platform (Vercel, Railway, Heroku, etc.)
2. **Don't use `.env.local`** in production - use the platform's environment variable settings
3. **Consider using a dedicated email service** like SendGrid, Mailgun, or AWS SES for better deliverability and analytics
4. **Set up SPF and DKIM records** if using a custom domain for better email deliverability

## Alternative: Using SendGrid (Recommended for Production)

For production applications, consider using SendGrid instead of Gmail:

1. Sign up at [SendGrid](https://sendgrid.com/)
2. Get an API key
3. Update your server code to use SendGrid's Node.js library
4. Benefits: Better deliverability, analytics, higher sending limits

## Need Help?

If you encounter issues not covered here:

1. Check the server console logs for detailed error messages
2. Verify all environment variables are correctly set
3. Ensure your server can make outbound connections on port 587 (SMTP)
4. Test with a simple nodemailer script to isolate the issue

---

**Current Configuration Status:**
- ✅ Gmail credentials are already configured in your `.env.local`
- ✅ Backend API endpoint is ready at `/api/request-order`
- ✅ Frontend modal and buttons are implemented
- ✅ Ready to test!
