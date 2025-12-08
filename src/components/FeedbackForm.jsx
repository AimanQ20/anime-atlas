import { useState } from 'react'
import { saveFeedback } from '../services/feedbackService'

export default function FeedbackForm() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error messages when user starts typing
    if (submitStatus === 'error') {
      setSubmitStatus(null)
      setErrorMessage('')
    }
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      setErrorMessage('Name is required')
      return false
    }
    if (!formData.email.trim()) {
      setErrorMessage('Email is required')
      return false
    }
    if (!formData.email.includes('@')) {
      setErrorMessage('Please enter a valid email address')
      return false
    }
    if (!formData.message.trim()) {
      setErrorMessage('Message is required')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    // Prevent default form submission (page refresh)
    e.preventDefault()

    // Validate form before submission
    if (!validateForm()) {
      setSubmitStatus('error')
      return
    }

    // Set loading state and clear previous status
    setIsSubmitting(true)
    setSubmitStatus(null)
    setErrorMessage('')

    try {
      await saveFeedback(formData)

      // Success: Show success message and reset form
      setSubmitStatus('success')
      setFormData({
        name: '',
        email: '',
        message: ''
      })

      // Clear success message after 5 seconds (optional)
      setTimeout(() => {
        setSubmitStatus(null)
      }, 5000)
    } catch (error) {

      console.error('Failed to submit feedback:', error)
      setSubmitStatus('error')
      
      // Set specific error message based on error type
      if (error.message.includes('Missing required fields')) {
        setErrorMessage('Please fill in all fields')
      } else if (error.message.includes('network') || error.message.includes('Network')) {
        setErrorMessage('Network error. Please check your connection and try again.')
      } else {
        setErrorMessage('Failed to submit feedback. Please try again later.')
      }
    } finally {
      // Always reset loading state, whether success or error
      setIsSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl mx-auto space-y-6">
      {/* Name Input Field */}
      <div>
        <label htmlFor="name" className="block text-white text-sm font-medium mb-2">
          Name:
        </label>
        <input
          type="text"
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          className="w-full px-4 py-3 rounded bg-gray-800 text-white border-2 border-gray-600 focus:outline-none focus:border-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      {/* Email Input Field */}
      <div>
        <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          className="w-full px-4 py-3 rounded bg-gray-800 text-white border-2 border-gray-600 focus:outline-none focus:border-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        />
      </div>

      {/* Message Textarea Field */}
      <div>
        <label htmlFor="message" className="block text-white text-sm font-medium mb-2">
          Message:
        </label>
        <textarea
          id="message"
          name="message"
          value={formData.message}
          onChange={handleChange}
          disabled={isSubmitting}
          required
          rows={6}
          className="w-full px-4 py-3 rounded bg-gray-800 text-white border-2 border-gray-600 focus:outline-none focus:border-red-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed resize-vertical"
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-6 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
      </button>

      {/* Success Message */}
      {submitStatus === 'success' && (
        <div className="bg-green-500 text-white px-4 py-3 rounded text-center">
          <p>Thank you! Your feedback has been submitted successfully.</p>
        </div>
      )}

      {/* Error Message */}
      {submitStatus === 'error' && (
        <div className="bg-red-600 text-white px-4 py-3 rounded text-center">
          <p>{errorMessage || 'Error submitting feedback. Please try again.'}</p>
        </div>
      )}
    </form>
  )
}

