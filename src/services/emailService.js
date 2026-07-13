import emailjs from '@emailjs/browser'

// Initialize EmailJS with your public key
const initEmailJS = () => {
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
  
  if (!publicKey) {
    console.error('EmailJS public key not found in environment variables')
    return false
  }
  
  try {
    emailjs.init(publicKey)
    return true
  } catch (error) {
    console.error('Failed to initialize EmailJS:', error)
    return false
  }
}

// Send contact form email using sendForm (maps HTML form fields directly to template)
export const sendContactEmail = async (formElement) => {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID

  if (!serviceId || !templateId) {
    throw new Error('EmailJS credentials are not configured properly')
  }

  // Validate required fields before sending
  const name = formElement.querySelector('input[name="name"]')?.value
  const email = formElement.querySelector('input[name="email"]')?.value
  const message = formElement.querySelector('textarea[name="message"]')?.value

  if (!name || !email || !message) {
    throw new Error('Name, email, and message are required')
  }

  // Validate email format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    throw new Error('Please enter a valid email address')
  }

  try {
    // sendForm automatically extracts all form fields (name, email, subject, message, time)
    // and maps them to EmailJS template variables
    const response = await emailjs.sendForm(
      serviceId,
      templateId,
      formElement
    )

    if (response.status === 200) {
      return { success: true, message: 'Email sent successfully!' }
    }
  } catch (error) {
    console.error('EmailJS error:', error)
    throw new Error(
      error.text || 'Failed to send email. Please try again later.'
    )
  }
}

// Initialize on module load
initEmailJS()

export default {
  sendContactEmail,
}
