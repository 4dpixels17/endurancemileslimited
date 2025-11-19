# Gmail Integration Setup for Contact Form

## Quick Setup Guide (5 minutes)

Your contact form is now ready to send emails to **evansray1717@gmail.com** using EmailJS with Gmail. Follow these steps:

### Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email address

### Step 2: Connect Gmail Service
1. Once logged in, go to **Email Services** in the left sidebar
2. Click **"Add New Service"**
3. Select **"Gmail"** from the list
4. Click **"Connect Account"** and sign in with your Gmail (evansray1717@gmail.com or another Gmail)
5. Grant EmailJS permission to send emails on your behalf
6. **Copy the Service ID** (looks like: `service_abc1234`) - you'll need this!

### Step 3: Create Email Template
1. Go to **Email Templates** in the left sidebar
2. Click **"Create New Template"**
3. Set up your template:

**Template Settings:**
- **To Email:** evansray1717@gmail.com
- **From Name:** {{from_name}}
- **From Email:** {{from_email}}
- **Subject:** New Contact Form Submission from {{from_name}}

**Message Body:**
```
You have received a new contact form submission from Endurance Miles website:

━━━━━━━━━━━━━━━━━━━━━━━━━━
CONTACT INFORMATION
━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: {{from_name}}
Email: {{from_email}}
Phone: {{phone}}
City: {{city}}
State: {{state}}

━━━━━━━━━━━━━━━━━━━━━━━━━━
MESSAGE
━━━━━━━━━━━━━━━━━━━━━━━━━━

{{message}}

━━━━━━━━━━━━━━━━━━━━━━━━━━
SECURITY HASHES (for verification)
━━━━━━━━━━━━━━━━━━━━━━━━━━

Hashed Email: {{hashed_email}}
Hashed Phone: {{hashed_phone}}

━━━━━━━━━━━━━━━━━━━━━━━━━━

This email was sent from the Endurance Miles contact form.
```

4. Click **"Save"**
5. **Copy the Template ID** (looks like: `template_xyz5678`) - you'll need this!

### Step 4: Get Your Public Key
1. Click on your **Account** name in the top right
2. Go to **"Account"** settings
3. Find **"Public Key"** section
4. **Copy your Public Key** (looks like: `abcXYZ123_aBcDeFgHiJ`)

### Step 5: Update the Code
Open `/components/ContactUs.tsx` and find these lines (around line 98-102):

```typescript
await emailjs.send(
  'service_xxxxxxx', // Replace with your Gmail Service ID
  'template_xxxxxxx', // Replace with your Template ID
  templateParams,
  'YOUR_PUBLIC_KEY' // Replace with your Public Key
);
```

Replace with your actual values:
```typescript
await emailjs.send(
  'service_abc1234', // Your Service ID
  'template_xyz5678', // Your Template ID
  templateParams,
  'abcXYZ123_aBcDeFgHiJ' // Your Public Key
);
```

### Step 6: Test It!
1. Go to your Contact Us page
2. Fill out the form
3. Click "Send Message"
4. Check evansray1717@gmail.com for the email!

---

## Features Included

✅ **Form Validation** - Ensures all required fields are filled  
✅ **Input Sanitization** - Removes harmful characters from user input  
✅ **SHA-256 Hashing** - Email and phone are hashed for security  
✅ **Loading State** - Button shows "SENDING..." during submission  
✅ **Success/Error Notifications** - Toast messages for user feedback  
✅ **Form Reset** - Clears form after successful submission  

---

## Troubleshooting

**Error: "Failed to send message"**
- Check that all three values (Service ID, Template ID, Public Key) are correct
- Make sure there are no extra spaces in the strings
- Verify your Gmail is connected in EmailJS dashboard

**Not receiving emails?**
- Check your Gmail spam folder
- Verify the template "To Email" is set to evansray1717@gmail.com
- Try sending a test email from EmailJS dashboard first

**Still having issues?**
- EmailJS free plan allows 200 emails per month
- Check EmailJS dashboard for error logs
- Make sure you granted Gmail permissions during setup

---

## Changing the Recipient Email Later

To change from evansray1717@gmail.com to a different email:

1. Go to EmailJS Email Templates
2. Edit your template
3. Change the **"To Email"** field to your new email address
4. Save the template
5. No code changes needed!

---

## Security Notes

- User emails and phone numbers are hashed using SHA-256 before being sent
- All user inputs are sanitized to prevent XSS attacks
- EmailJS handles Gmail authentication securely (no passwords in code)
- Your Public Key is safe to use in frontend code

---

**Need help?** Visit https://www.emailjs.com/docs/ for detailed documentation.
