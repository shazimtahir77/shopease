
import { useState } from 'react'

function Home() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData(previousData => ({
      ...previousData,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)

    setFormData({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <>
      <section className="hero" id="home">
        <h2>Welcome to ShopEase!</h2>
        <p>Discover amazing products at affordable prices.</p>
      </section>

      <section className="products">
        <h2>Contact Us</h2>

        <form className="contact-form" onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit">Submit</button>

          {submitted && (
            <p>Thank you! Your message has been submitted.</p>
          )}

        </form>
      </section>
    </>
  )
}

export default Home
