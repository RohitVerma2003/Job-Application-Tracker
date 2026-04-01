export const emailVerificationTemplate = (otp:string) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
    <h1 style="color: #4CAF50; text-align: center;">Email Verification</h1>
    <p>Hello,</p>
    <p>Thank you for signing up with <strong>Guide Topper</strong>! To complete your registration, please use the following OTP to verify your email address:</p>
    <div style="text-align: center; margin: 20px 0;">
        <h2 style="background-color: #f0f0f0; display: inline-block; padding: 10px 20px; border-radius: 5px; color: #333;">${otp}</h2>
    </div>
    <p>This OTP is valid for <strong>10 minutes</strong>. Please do not share it with anyone.</p>
    <p>If you did not request this, please ignore this email.</p>
    <p>Best regards,<br> Guide Topper Team</p>
    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
    <p style="font-size: 12px; color: #888; text-align: center;">
         Need help?  <a href="mailto:support@guidetopper.com" style="color: #4CAF50;">Email Us</a> |
        <a href="https://guidetopper.com/privacy_policy" style="color: #4CAF50;">Privacy Policy</a>
    </p>
</div>
`;

export const forgotPasswordTemplate = (otp:string) => `
 <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
    <h1 style="color: #FF5722;">Forgot Password</h1>
    <p>Hello,</p>
    <p>We received a request to reset your password for your <strong>Guide Topper</strong> account. Use the following OTP to reset your password:</p>
    <div style="text-align: center; margin: 20px 0;">
      <h2 style="background-color: #f0f0f0; display: inline-block; padding: 10px 20px; border-radius: 5px; color: #333;">${otp}</h2>
    </div>
    <p>This OTP is valid for <strong>10 minutes</strong>. If you did not request this, please contact us immediately.</p>
    <p>Best regards,<br>The Guide Topper Team</p>
  </div>
`;

export const passwordResetSuccessTemplate = () => `
 <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
    <h1 style="color: #4CAF50;">Password Reset Successful</h1>
    <p>Hello,</p>
    <p>Your password for your <strong>Guide Topper</strong> account has been reset successfully.</p>
    <p>If you did not initiate this change, please contact our support team immediately.</p>
    <p>Best regards,<br>The Guide Topper Team</p>
  </div>
`;


export const applicationUpdateTemplate = (studentName:string, updateMessage:string) => `
<div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 10px;">
    <h1 style="color: #4CAF50; text-align: center;">Application Update</h1>
    <p>Hello ${studentName},</p>
    <p>We hope you are doing well! We wanted to inform you about an important update regarding your application with <strong>Guide Topper</strong>:</p>
    <div style="background-color: #f0f0f0; padding: 15px; border-radius: 5px; margin: 20px 0; text-align: center;">
        <p style="color: #333; font-size: 16px;">${updateMessage}</p>
    </div>
    <p>If you have any questions or require further assistance, feel free to reach out to our support team.</p>
    <p>Best regards,<br> Guide Topper Team</p>
    <hr style="border: none; border-top: 1px solid #ddd; margin: 20px 0;" />
    <p style="font-size: 12px; color: #888; text-align: center;">
         Need help?  <a href="mailto:support@guruocean.com" style="color: #4CAF50;">Email Us</a> |
        <a href="https://guidetopper.com/privacy_policy" style="color: #4CAF50;">Privacy Policy</a>
    </p>
</div>
`;

export default applicationUpdateTemplate;
