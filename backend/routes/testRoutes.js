import express from 'express';
import { protect, authorizeRoles } from '../middleware/authMiddleware.js';
import { sendNotificationEmail, sendAdminNotification } from '../utils/email.js';

const router = express.Router();

/**
 * @desc    Test email functionality
 * @route   POST /api/test/email
 * @access  Private/Admin
 */
router.post('/email', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const { to, subject, content } = req.body;
    
    const result = await sendNotificationEmail(
      to || process.env.ADMIN_EMAIL,
      subject || 'Test Email from Anime Atlas',
      content || '<p>This is a test email to verify the email notification system is working correctly.</p>'
    );
    
    if (result.success) {
      res.json({
        success: true,
        message: 'Test email sent successfully',
        messageId: result.messageId,
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Failed to send test email',
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

/**
 * @desc    Test admin notification functionality
 * @route   POST /api/test/admin-notification
 * @access  Private/Admin
 */
router.post('/admin-notification', protect, authorizeRoles('admin'), async (req, res) => {
  try {
    const { subject, message } = req.body;
    
    const result = await sendAdminNotification(
      subject || 'Test Admin Notification',
      message || '<p>This is a test notification sent to all system administrators.</p>'
    );
    
    res.json({
      success: result.success,
      message: `Notification sent to ${result.totalSent} admin(s), ${result.totalFailed} failed`,
      totalSent: result.totalSent,
      totalFailed: result.totalFailed,
      results: result.results,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
});

export default router;
