const twilio = require('twilio');

// Initialize Twilio client
// We use a try-catch to ensure the app doesn't crash if credentials are missing
let client = null;
try {
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
        client = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
    }
} catch (error) {
    console.warn("Twilio credentials missing or invalid:", error.message);
}

/**
 * Sends an SMS immediately using Twilio
 * @param {string} phoneNumber - The recipient's phone number
 * @param {string} message - The SMS message text
 */
const sendSMS = async (phoneNumber, message) => {
    try {
        if (!client) {
            console.warn(`[Mock SMS] To: ${phoneNumber} | Message: ${message}`);
            return { success: true, sid: 'mock_sid_for_testing' };
        }

        const response = await client.messages.create({
            body: message,
            from: process.env.TWILIO_PHONE_NUMBER,
            to: phoneNumber
        });
        
        console.log(`SMS Sent Successfully. SID: ${response.sid}`);
        return { success: true, sid: response.sid };
    } catch (error) {
        console.error('Error sending SMS:', error);
        return { success: false, error: error.message };
    }
};

module.exports = {
    sendSMS
};
