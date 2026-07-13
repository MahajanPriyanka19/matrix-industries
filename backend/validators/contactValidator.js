const Joi = require("joi");

const contactSchema = Joi.object({
  name: Joi.string()
    .trim()
    .min(3)
    .max(50)
    .pattern(/^[A-Za-z\s]+$/)
    .required()
    .messages({
      "string.empty": "Name is required",
      "string.min": "Name must be at least 3 characters",
      "string.max": "Name cannot exceed 50 characters",
      "string.pattern.base":
        "Name can only contain letters and spaces",
    }),

  email: Joi.string()
    .trim()
    .lowercase()
    .email()
    .required()
    .messages({
      "string.empty": "Email is required",
      "string.email": "Please enter a valid email address",
    }),

  phone: Joi.string()
    .trim()
    .pattern(/^\+?[0-9]{10,15}$/)
    .required()
    .messages({
      "string.empty": "Phone number is required",
      "string.pattern.base":
        "Phone number must contain 10-15 digits",
    }),

  company: Joi.string()
    .trim()
    .allow("")
    .max(100)
    .messages({
      "string.max":
        "Company name cannot exceed 100 characters",
    }),

  message: Joi.string()
    .trim()
    .min(20)
    .max(1000)
    .required()
    .messages({
      "string.empty": "Message is required",
      "string.min":
        "Message must contain at least 20 characters",
      "string.max":
        "Message cannot exceed 1000 characters",
    }),
});

module.exports = contactSchema;