const express = require("express");
const app = express();
const PORT = 3000;

// Enable JSON parsing middleware
app.use(express.json());

// Create Validation Middleware
const validateRegistration = (req, res, next) => {
  const { name, email, password } = req.body;
  let errors = [];

  // Validate Name (Presence & letters/spaces only)
  // Regex ^[A-Za-z\s]+$ makes sure the name contains only letters and spaces
  if (!name || !/^[A-Za-z\s]+$/.test(name)) {
    errors.push("Name is required and must contain only letters and spaces.");
  }

  // Email Format Validation (Presence & Regex format)
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("Valid email is required.");
  }

  // Password Length & Complexity Validation
  // Password must be at least 8 characters long and contain at least one special character
  const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;
  if (!password || password.length < 8 || !specialCharRegex.test(password)) {
    errors.push(
      "Password must be at least 8 characters long and contain a special character.",
    );
  }

  // Send Structured Validation Errors & Prevent reaching controller
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: "Invalid input data",
      details: errors,
    });
  }

  next();
};

// Create Demo API Route
// Add middleware "validateRegistration" to the POST /register route
app.post("/register", validateRegistration, (req, res) => {
  // In a real application, you would save the user data to a database here
  const { name, email } = req.body;

  res.status(201).json({
    success: true,
    message: `User ${name} registered successfully with email ${email}!`,
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
