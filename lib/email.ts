/**
 * Email service using Resend
 */

import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}

export async function sendEmail(options: EmailOptions) {
  try {
    const result = await resend.emails.send({
      from: 'noreply@darewebstudio.com',
      ...options,
    });

    if (result.error) {
      throw new Error(result.error.message);
    }

    return result.data;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
}

export async function sendContactNotification(data: {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  service_interested?: string;
  message: string;
}) {
  const html = `
    <h2>New Contact Request</h2>
    <p><strong>Name:</strong> ${data.name}</p>
    <p><strong>Email:</strong> ${data.email}</p>
    ${data.phone ? `<p><strong>Phone:</strong> ${data.phone}</p>` : ''}
    ${data.company ? `<p><strong>Company:</strong> ${data.company}</p>` : ''}
    ${data.service_interested ? `<p><strong>Service Interested:</strong> ${data.service_interested}</p>` : ''}
    <p><strong>Message:</strong></p>
    <p>${data.message.replace(/\n/g, '<br>')}</p>
  `;

  return sendEmail({
    to: 'contact@darewebstudio.com',
    subject: `New Contact Request from ${data.name}`,
    html,
    replyTo: data.email,
  });
}

export async function sendWelcomeEmail(email: string, name: string) {
  const html = `
    <h2>Welcome to Dare Web Studio!</h2>
    <p>Hi ${name},</p>
    <p>Thank you for reaching out to us. We appreciate your interest in our services.</p>
    <p>We'll get back to you as soon as possible.</p>
    <p>Best regards,<br>Dare Web Studio Team</p>
  `;

  return sendEmail({
    to: email,
    subject: 'Welcome to Dare Web Studio',
    html,
  });
}
