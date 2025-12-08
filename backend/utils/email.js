import nodemailer from 'nodemailer';
import dotenv from 'dotenv';

dotenv.config();

// List of admin email addresses
const ADMIN_EMAILS = [
  process.env.ADMIN_EMAIL || 'admin@anime-atlas.com',
  // Add more admin emails as needed
  // 'admin2@anime-atlas.com',
  // 'admin3@anime-atlas.com',
];

// Create reusable transporter
const createTransporter = () => {
  // For development: use ethereal.email (fake SMTP)
  // For production: use real SMTP like Gmail
  
  if (process.env.EMAIL_USERNAME && process.env.EMAIL_USERNAME !== 'your-email@gmail.com') {
    // Production configuration
    return nodemailer.createTransport({
      host: process.env.EMAIL_HOST,
      port: parseInt(process.env.EMAIL_PORT),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.EMAIL_USERNAME,
        pass: process.env.EMAIL_PASSWORD,
      },
    });
  } else {
    // Development: Log emails to console
    return nodemailer.createTransport({
      streamTransport: true,
      newline: 'unix',
      buffer: true
    });
  }
};

/**
 * Send email notification to admin when new anime is added
 */
export const sendNewAnimeNotification = async (anime, creator) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Anime Atlas <noreply@anime-atlas.com>',
      to: process.env.ADMIN_EMAIL || 'admin@anime-atlas.com',
      subject: `New Anime Added: ${anime.title}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">New Anime Entry Added</h2>
          <p>A new anime has been added to the database by <strong>${creator.name}</strong> (${creator.email}).</p>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1f2937;">Anime Details:</h3>
            <p><strong>Title:</strong> ${anime.title}</p>
            <p><strong>Genre:</strong> ${anime.genre}</p>
            <p><strong>Episodes:</strong> ${anime.episodes}</p>
            <p><strong>Rating:</strong> ${anime.rating}/10</p>
            <p><strong>Release Year:</strong> ${anime.releaseYear}</p>
            <p><strong>Status:</strong> ${anime.status}</p>
            <p><strong>Description:</strong> ${anime.description}</p>
          </div>
          
          <p style="color: #6b7280; font-size: 14px;">
            This is an automated notification from Anime Atlas.
          </p>
        </div>
      `,
      text: `
New Anime Added: ${anime.title}

A new anime has been added by ${creator.name} (${creator.email}).

Anime Details:
- Title: ${anime.title}
- Genre: ${anime.genre}
- Episodes: ${anime.episodes}
- Rating: ${anime.rating}/10
- Release Year: ${anime.releaseYear}
- Status: ${anime.status}
- Description: ${anime.description}

This is an automated notification from Anime Atlas.
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    
    if (process.env.NODE_ENV !== 'test') {
      if (process.env.EMAIL_USERNAME === 'your-email@gmail.com' || !process.env.EMAIL_USERNAME) {
        console.log('📧 [DEV MODE] Email notification (not sent):');
        console.log('To:', mailOptions.to);
        console.log('Subject:', mailOptions.subject);
        console.log('---');
      } else {
        console.log('✅ Email sent:', info.messageId);
      }
    }
    
    return { success: true, messageId: info.messageId};
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send email notification to admin when new genre is added
 */
export const sendNewGenreNotification = async (genre, creator) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Anime Atlas <noreply@anime-atlas.com>',
      to: process.env.ADMIN_EMAIL || 'admin@anime-atlas.com',
      subject: `New Genre Added: ${genre.name}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #9333ea;">New Genre Added</h2>
          <p>A new genre has been added to the database by <strong>${creator.name}</strong> (${creator.email}).</p>
          
          <div style="background-color: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #1f2937;">Genre Details:</h3>
            <p><strong>Name:</strong> ${genre.name}</p>
            <p><strong>Description:</strong> ${genre.description}</p>
          </div>
          
          <p style="color: #6b7280; font-size: 14px;">
            This is an automated notification from Anime Atlas.
          </p>
        </div>
      `,
      text: `
New Genre Added: ${genre.name}

A new genre has been added by ${creator.name} (${creator.email}).

Genre Details:
- Name: ${genre.name}
- Description: ${genre.description}

This is an automated notification from Anime Atlas.
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    
    if (process.env.EMAIL_USERNAME === 'your-email@gmail.com' || !process.env.EMAIL_USERNAME) {
      console.log('📧 [DEV MODE] Email notification (not sent):');
      console.log('To:', mailOptions.to);
      console.log('Subject:', mailOptions.subject);
      console.log('---');
    } else {
      console.log('✅ Email sent:', info.messageId);
    }
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send general notification email
 */
export const sendNotificationEmail = async (to, subject, content) => {
  try {
    const transporter = createTransporter();
    
    const mailOptions = {
      from: process.env.EMAIL_FROM || 'Anime Atlas <noreply@anime-atlas.com>',
      to,
      subject,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Anime Atlas Notification</h2>
          ${content}
          <p style="color: #6b7280; font-size: 14px; margin-top: 30px;">
            This is an automated notification from Anime Atlas.
          </p>
        </div>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    
    if (process.env.EMAIL_USERNAME === 'your-email@gmail.com' || !process.env.EMAIL_USERNAME) {
      console.log('📧 [DEV MODE] Email notification (not sent):');
      console.log('To:', mailOptions.to);
      console.log('Subject:', mailOptions.subject);
      console.log('---');
    } else {
      console.log('✅ Email sent:', info.messageId);
    }
    
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Email sending failed:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Send email notification to all system administrators
 * @param {string} subject - Email subject line
 * @param {string} message - Email message content (plain text or HTML)
 * @returns {Promise<Object>} Object containing success status and details
 */
export const sendAdminNotification = async (subject, message) => {
  const results = [];
  const transporter = createTransporter();
  
  console.log(`📧 Sending admin notification to ${ADMIN_EMAILS.length} administrator(s)...`);
  
  for (const adminEmail of ADMIN_EMAILS) {
    try {
      const mailOptions = {
        from: process.env.EMAIL_FROM || 'Anime Atlas <noreply@anime-atlas.com>',
        to: adminEmail,
        subject: subject,
        html: message,
      };
      
      const info = await transporter.sendMail(mailOptions);
      
      if (process.env.EMAIL_USERNAME === 'your-email@gmail.com' || !process.env.EMAIL_USERNAME) {
        console.log(`📧 [DEV MODE] Email notification (not sent) to: ${adminEmail}`);
        console.log('Subject:', subject);
        console.log('---');
      } else {
        console.log(`✅ Email sent successfully to ${adminEmail}: ${info.messageId}`);
      }
      
      results.push({
        email: adminEmail,
        success: true,
        messageId: info.messageId,
      });
    } catch (error) {
      console.error(`❌ Failed to send email to ${adminEmail}:`, error.message);
      results.push({
        email: adminEmail,
        success: false,
        error: error.message,
      });
    }
  }
  
  const successCount = results.filter(r => r.success).length;
  const failureCount = results.filter(r => !r.success).length;
  
  console.log(`📊 Email notification summary: ${successCount} sent, ${failureCount} failed`);
  
  return {
    success: successCount > 0,
    totalSent: successCount,
    totalFailed: failureCount,
    results: results,
  };
};
