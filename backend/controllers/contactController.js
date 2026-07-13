const Contact = require("../models/Contact");
const contactSchema = require("../validators/contactValidator");

const submitContact = async (req, res) => {
  try {
    // Joi Validation
    const { error, value } = contactSchema.validate(req.body, {
      abortEarly: false,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: error.details.map((err) => err.message),
      });
    }

    const {
      name,
      email,
      phone,
      company,
      message,
    } = value;

    // Duplicate Check (Optional but Recommended)
    const existingContact = await Contact.findOne({
      email,
      message,
    });

    if (existingContact) {
      return res.status(409).json({
        success: false,
        message:
          "This enquiry has already been submitted.",
      });
    }

    // Save Contact
    const contact = await Contact.create({
      name,
      email,
      phone,
      company,
      message,
    });

    return res.status(201).json({
      success: true,
      message: "Message submitted successfully.",
      data: contact,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  submitContact,
};