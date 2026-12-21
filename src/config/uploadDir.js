const os = require('os');
const path = require('path');

// Netlify Functions can only write to the temp folder (files there are NOT kept)
module.exports = process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME
    ? path.join(os.tmpdir(), 'uploads')
    : path.join(process.cwd(), 'src', 'uploads');