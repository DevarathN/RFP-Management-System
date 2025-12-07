import { sendEmail } from "./email.js";

/**
 * Simulate replies ONLY from vendors the RFP was sent to.
 * @param {Object} rfp - RFP document
 * @param {Array} vendors - array of Vendor documents (with name + email)
 */
export function simulateVendors(rfp, vendors) {
  vendors.forEach((vendor, i) => {
    setTimeout(() => {
      const price = 20000 + Math.floor(Math.random() * 5000);
      const days = 10 + Math.floor(Math.random() * 15);

      const body = `
Hello,

${vendor.name} is pleased to submit our offer.

Total Price: $${price}
Delivery Time: ${days} days
Warranty: 2 years
Payment Terms: Net 30

Regards,
${vendor.name}
`;

      // ✅ Send INTO your RFP inbox, but FROM the vendor
      sendEmail({
        to: process.env.EMAIL_USER, // your inbox (so Gmail listener sees it)
        from: vendor.email, // pretend it came from vendor
        subject: `RFP ID: ${rfp._id} | Auto Vendor Reply from ${vendor.name}`,
        text: body,
      });

      console.log(`🤖 ${vendor.name} auto-replied from ${vendor.email}`);
    }, (i + 1) * 15000); // 15s, 30s, 45s, etc.
  });
}
