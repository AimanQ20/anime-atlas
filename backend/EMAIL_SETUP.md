# Email Notifications Setup Guide

## Overview
The Anime Atlas backend uses **Nodemailer** to send email notifications to admins when new content is added to the database.

## Features
- ✅ Email notifications when new anime is added
- ✅ Email notifications when new genre is added
- ✅ Development mode (logs emails to console instead of sending)
- ✅ Production mode (sends real emails via SMTP)
- ✅ Test endpoint for verifying email functionality

## Configuration

### Environment Variables
Add these to your `.env` file:

```env
# Email Configuration
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USERNAME=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
EMAIL_FROM=Anime Atlas <noreply@anime-atlas.com>
ADMIN_EMAIL=admin@anime-atlas.com
```

### Gmail Setup (Recommended)

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate an App Password:**
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Select "Mail" and "Other (Custom name)"
   - Copy the generated 16-character password

3. **Update .env file:**
   ```env
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USERNAME=your-gmail@gmail.com
   EMAIL_PASSWORD=your-16-char-app-password
   EMAIL_FROM=Anime Atlas <your-gmail@gmail.com>
   ADMIN_EMAIL=admin-email@example.com
   ```

### Other SMTP Providers

**Outlook/Hotmail:**
```env
EMAIL_HOST=smtp-mail.outlook.com
EMAIL_PORT=587
```

**Yahoo:**
```env
EMAIL_HOST=smtp.mail.yahoo.com
EMAIL_PORT=587
```

**Custom SMTP:**
```env
EMAIL_HOST=your-smtp-server.com
EMAIL_PORT=587
```

## Development Mode

When `EMAIL_USERNAME` is set to `your-email@gmail.com` (default), emails are **NOT sent** but logged to the console:

```
📧 [DEV MODE] Email notification (not sent):
To: admin@anime-atlas.com
Subject: New Anime Added: Demon Slayer
---
```

This allows testing without needing real SMTP credentials.

## Production Mode

Once you configure real SMTP credentials, emails will be sent automatically:

```
✅ Email sent: <message-id>
```

## Email Triggers

### 1. New Anime Added
**Trigger:** Admin creates a new anime entry via `/api/anime` (POST)

**Email Contains:**
- Anime title
- Genre, episodes, rating
- Release year, status
- Description
- Creator's name and email

### 2. New Genre Added
**Trigger:** Admin creates a new genre via `/api/genres` (POST)

**Email Contains:**
- Genre name
- Description
- Creator's name and email

## Testing Email Functionality

### Test Endpoint
Send a test email to verify configuration:

**Endpoint:** `POST /api/test/email`  
**Auth:** Requires admin login  
**Body (optional):**
```json
{
  "to": "test@example.com",
  "subject": "Test Email",
  "content": "<p>Testing email system</p>"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Test email sent successfully",
  "messageId": "<message-id>"
}
```

### Using Postman/Thunder Client:

1. Login as admin to get token
2. Send POST request to `http://localhost:5000/api/test/email`
3. Headers: `Authorization: Bearer <your-token>`
4. Body (optional): JSON with to/subject/content
5. Check response for success

### Using cURL:

```bash
curl -X POST http://localhost:5000/api/test/email \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "test@example.com",
    "subject": "Test Email",
    "content": "<p>This is a test</p>"
  }'
```

## Email Templates

### New Anime Template
- Professional HTML design
- Includes all anime details
- Creator information
- Responsive layout

### New Genre Template
- Clean, simple layout
- Genre name and description
- Creator attribution

## Error Handling

Email sending is **non-blocking**:
- If email fails, the API request still succeeds
- Errors are logged to console
- User is not affected by email failures

## Troubleshooting

### Emails not sending in production:
1. ✅ Check `.env` file has correct credentials
2. ✅ Verify `EMAIL_USERNAME` is not `your-email@gmail.com`
3. ✅ Check Gmail App Password is 16 characters (no spaces)
4. ✅ Ensure 2FA is enabled on Gmail
5. ✅ Check server logs for error messages

### Gmail blocking sign-in:
- Enable "Less secure app access" (not recommended)
- OR use App Passwords (recommended)
- OR use OAuth2 (advanced)

### Port issues:
- Port 587: TLS (recommended)
- Port 465: SSL
- Port 25: Unencrypted (not recommended)

## Security Best Practices

1. ✅ Never commit `.env` file to Git
2. ✅ Use App Passwords, not main Gmail password
3. ✅ Use environment variables for all credentials
4. ✅ Rotate passwords periodically
5. ✅ Use a dedicated email account for notifications

## Future Enhancements

Possible additions:
- Welcome email when user registers
- Password reset emails
- Email verification
- Bulk notification system
- Email templates from database
- Email queue for high volume

## Support

For issues or questions:
- Check server logs: `npm start`
- Test endpoint: `POST /api/test/email`
- Verify `.env` configuration
- Check SMTP provider status
