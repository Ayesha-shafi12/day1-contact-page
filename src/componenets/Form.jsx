import { useState } from "react";

const Form = () => {
  const [submitted, setSubmitted] = useState(false);
  const [value, setValue] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    message: "",
    subject: "general inquiry",
  });
  const [error, setError] = useState({});

  const validateForm = () => {
    let newErrors = {};

    // Name
    if (!value.name.trim()) {
      newErrors.name = "Name is required";
    }

    // Email
    if (!value.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(value.email)) {
      newErrors.email = "Invalid email format";
    }

    // Phone
    if (!value.phone.trim()) {
      newErrors.phone = "Phone is required";
    }

    // Address
    if (!value.address.trim()) {
      newErrors.address = "Address is required";
    }

    // Message
    if (!value.message.trim()) {
      newErrors.message = "Message is required";
    }

    return newErrors;
  };

  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateForm();

    setError(validationErrors);

    // No Errors
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);

      console.log(value);

      // Clear Form
      setValue({
        name: "",
        email: "",
        phone: "",
        address: "",
        message: "",
        subject: "general inquiry",
      });
    } else {
      setSubmitted(false);
    }
  };

  return (
    <div>
      <h1>Form</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          id="name"
          name="name"
          value={value.name}
          onChange={(e) => setValue({ ...value, name: e.target.value })}
          required
        />
        {error.name && <span className="error">{error.name}</span>}

        <label htmlFor="email">Email:</label>
        <input
          type="text"
          id="email"
          name="email"
          value={value.email}
          onChange={(e) => setValue({ ...value, email: e.target.value })}
          required
        />
        {error.email && <span className="error">{error.email}</span>}

        <label htmlFor="phone">Phone:</label>
        <input
          type="tel"
          id="phone"
          name="phone"
          value={value.phone}
          onChange={(e) =>
            setValue({ ...value, phone: e.target.value.replace(/[^0-9]/g, "") })
          }
          required
        />
        {error.phone && <span className="error">{error.phone}</span>}
        <label htmlFor="address">Address:</label>
        <input
          type="text"
          id="address"
          name="address"
          value={value.address}
          onChange={(e) => setValue({ ...value, address: e.target.value })}
          required
        />
        {error.address && <span className="error">{error.address}</span>}
        <label htmlFor="message">Message:</label>
        <textarea
          id="message"
          name="message"
          rows="4"
          cols="50"
          value={value.message}
          onChange={(e) => setValue({ ...value, message: e.target.value })}
          required
        ></textarea>
        {error.message && <span className="error">{error.message}</span>}
        <label htmlFor="subject">Subject:</label>
        <select
          id="subject"
          name="subject"
          value={value.subject}
          onChange={(e) => setValue({ ...value, subject: e.target.value })}
          required
        >
          <option value="general inquiry">General Inquiry</option>
          <option value="support">Support</option>
          <option value="feedback">Feedback</option>
          <option value="other">Other</option>
        </select>
        <button type="submit">Submit</button>
        {submitted && (
          <div
            style={{
              color: "green",
              backgroundColor: "white",
              padding: "10px",
              marginBottom: "10px",
            }}
          >
            Successfully submitted!
          </div>
        )}
      </form>
    </div>
  );
};

export default Form;
