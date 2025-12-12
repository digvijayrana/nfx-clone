// Simple middleware to check required fields from a Mongoose model.
// Usage:
// const validateRequired = require('./middlewares/validateRequired');
// router.post('/contacts', validateRequired('Contact'), controller.create);

const mongoose = require('mongoose');

function validateRequired(modelName) {
  // Return an Express middleware function
  return (req, res, next) => {
    try {
      // If no model name provided, skip validation
      if (!modelName) return next();

      // Get the registered Mongoose model
      const Model = mongoose.models[modelName] || mongoose.model(modelName);
      const schema = Model && Model.schema;
      if (!schema || !schema.paths) return next();

      // Build a list of schema paths that have `required: true`
      const requiredFields = Object.keys(schema.paths).filter((p) => {
        if (p === '_id' || p === '__v') return false; // ignore internal fields
        const opts = schema.paths[p].options || {};
        // opts.required can be a boolean or a function; coerce to boolean
        return !!opts.required;
      });

      // Find which required fields are missing from req.body
      const missing = requiredFields.filter((field) => {
        // Support nested fields like 'address.street'
        const value = field.split('.').reduce((obj, key) => (obj && obj[key] !== undefined ? obj[key] : undefined), req.body);
        if (value === undefined || value === null) return true;
        if (typeof value === 'string' && value.trim() === '') return true; // empty string is missing
        return false;
      });

      if (missing.length > 0) {
        return res.status(400).json({ success: false, error: 'Missing required fields', missing });
      }

      // All good
      next();
    } catch (err) {
      // On unexpected errors, forward to error handler
      next(err);
    }
  };
}

module.exports = validateRequired;
