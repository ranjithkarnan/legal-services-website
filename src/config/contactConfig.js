export const contactConfig = {
  advocateName: "Advocate M. Tamilselvan",
  whatsappNumber: "917418787369",
  phoneDisplay: "7418787369",
  email: "tamil2013selvan@gmail.com",
  officeAddress:
    "No.132/114, Ennore High Road, Karnesan Nagar, Korukkupet, Chennai 600021",
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.132/114,+Ennore+High+Road,+Karnesan+Nagar,+Korukkupet,+Chennai+600021",
  googleMapEmbedUrl:
    "https://www.google.com/maps?q=No.132/114,+Ennore+High+Road,+Karnesan+Nagar,+Korukkupet,+Chennai,+Tamil+Nadu,+India&output=embed",
  googleBusinessProfileUrl: "https://maps.google.com/",
  directWhatsAppMessage: `Hello Advocate M. Tamilselvan,

I found your website and would like to request a legal consultation.

My Details:

Name:
Phone Number:
Case Type:
Brief Description:
Preferred Consultation Date:

Please let me know a convenient time to discuss my legal matter.

Thank you.`
};

export function createWhatsAppUrl(message) {
  return `https://wa.me/${contactConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function createDirectWhatsAppUrl() {
  return createWhatsAppUrl(contactConfig.directWhatsAppMessage);
}

export function createConsultationMessage(form) {
  return `LEGAL CONSULTATION REQUEST

Hello Advocate M. Tamilselvan,

I found your website and would like to request a legal consultation.

Name: ${form.name}
Phone Number: ${form.phone}
Email: ${form.email}
Case Type: ${form.caseType}
Subject: ${form.subject}
Preferred Consultation Date: ${form.preferredDate}

Brief Description:
${form.message}

Thank you.`;
}
