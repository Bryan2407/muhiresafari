// Controller responsible for sending email campaigns
export const sendCampaignEmail = async (req, res) => {
  try {
    // Extract subject and message from request body
    const { subject, message } = req.body;

    // Basic validation: subject and message are required
    if (!subject || !message) {
      return res.status(400).json({
        message: "Subject and message are required"
      });
    }

    // Find all clients (verified or not)
    // Select only the email field to optimize the query
    const users = await Client.find({}).select("email");

    const recipients = [
      ...new Set(
        users
          .map(user => (user.email || "").trim().toLowerCase())
          .filter(email => email && email.includes("@"))
      )
    ];

    // Check if there are any users to receive the campaign
    if (!recipients.length) {
      return res.status(400).json({
        message: "No emails found"
      });
    }

    // Create a campaign record in the database
    const campaign = await EmailCampaign.create({
      subject,                   // Campaign subject
      message,                   // Campaign message content
      sentBy: req.user.id,       // User who sent the campaign
      totalRecipients: recipients.length, // Number of recipients
      status: "pending"          // Initial campaign status
    });

    console.log("Campaign recipients:", recipients);

    let sentCount = 0;
    const failedRecipients = [];

    // Send emails sequentially to log per-recipient failures clearly
    for (const email of recipients) {
      const info = await sendEmail(
        email,     // Recipient email address
        subject,   // Email subject
        `
          <div style="font-family:Arial">
            ${message}
            <hr />
            <small>Muhire Safari</small>
          </div>
        ` // HTML email body
      );

      if (info) {
        sentCount += 1;
      } else {
        failedRecipients.push(email);
      }
    }

    // Update campaign status after successful sending
    campaign.status = "sent";
    await campaign.save();

    // Send success response
    res.json({
      message: "Emails sent successfully",
      total: recipients.length,
      sent: sentCount,
      failed: failedRecipients.length,
      failedRecipients
    });

  } catch (error) {
    // Log error for debugging purposes
    console.error("❌ Email campaign error:", error);

    // Return generic server error
    res.status(500).json({
      message: "Error sending campaign"
    });
  }
};
