import heroBannerImage from "figma:asset/d9a52e9ac26262a32a0f30c26f98074bfce962aa.png";
import boxerLogo from "figma:asset/84be65fcd043f88752a4b8d938224801d166375d.png";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import { LocationsSection } from "./LocationsSection";
import { useState } from "react";
import emailjs from "emailjs-com";
import { toast } from "sonner@2.0.3";

export function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    email: "",
    phone: "",
    city: "",
    state: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sanitize input to remove harmful characters
  const sanitizeInput = (input: string, isMessage: boolean = false): string => {
    // For message fields, preserve spaces and line breaks
    if (isMessage) {
      return input
        .replace(/[<>]/g, ""); // Only remove HTML tags
    }
    // For other fields, standard sanitization
    return input
      .replace(/[<>]/g, "") // Remove HTML tags
      .replace(/[^\w\s@.,\-()]/g, ""); // Allow only safe characters
  };

  // Simple hash function for demonstration
  const hashString = async (str: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest(
      "SHA-256",
      data,
    );
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value } = e.target;
    const isMessage = name === "message";
    setFormData((prev) => ({
      ...prev,
      [name]: sanitizeInput(value, isMessage),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Validate form
      if (
        !formData.firstName ||
        !formData.email ||
        !formData.phone ||
        !formData.message
      ) {
        toast.error("Please fill in all required fields");
        setIsSubmitting(false);
        return;
      }

      // Hash sensitive data
      const hashedPhone = await hashString(formData.phone);
      const hashedEmail = await hashString(formData.email);

      // Prepare email template parameters
      const templateParams = {
        to_email: "endurancemileslimited@gmail.com",
        from_name: formData.firstName,
        from_email: formData.email,
        phone: formData.phone,
        city: formData.city,
        state: formData.state,
        message: formData.message,
        hashed_phone: hashedPhone,
        hashed_email: hashedEmail,
      };

      // Send email using EmailJS with Gmail
      // SETUP INSTRUCTIONS FOR GMAIL:
      // 1. Go to https://www.emailjs.com/ and sign up
      // 2. Go to Email Services and click "Add New Service"
      // 3. Select "Gmail" and connect your Gmail account (endurancemileslimited@gmail.com)
      // 4. Go to Email Templates and create a new template with this content:
      //    Subject: New Contact Form Submission from {{from_name}}
      //    Body:
      //    Name: {{from_name}}
      //    Email: {{from_email}}
      //    Phone: {{phone}}
      //    City: {{city}}
      //    State: {{state}}
      //    Message: {{message}}
      //
      //    Security Hashes:
      //    Hashed Email: {{hashed_email}}
      //    Hashed Phone: {{hashed_phone}}
      // 5. Copy your Service ID, Template ID, and Public Key from EmailJS dashboard
      // 6. Replace the values below:

      await emailjs.send(
        "service_ofjbm2f", // Gmail Service ID from EmailJS
        "template_kp7ulnc", // Template ID from EmailJS
        templateParams,
        "EdIviPV4dnI7-3GsQ", // Public Key from EmailJS Account page
      );

      toast.success(
        "Message sent successfully! We will contact you soon.",
      );

      // Reset form
      setFormData({
        firstName: "",
        email: "",
        phone: "",
        city: "",
        state: "",
        message: "",
      });
    } catch (error) {
      console.error("Error sending email:", error);
      toast.error(
        "Failed to send message. Please check EmailJS configuration.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Hero Banner */}
      <div
        className="relative w-full min-h-[320px] bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBannerImage})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative z-10 w-[80%] mx-auto h-full min-h-[320px] flex items-end pb-12">
          <h1
            className="text-white text-5xl md:text-6xl lg:text-7xl uppercase tracking-wide"
            style={{
              fontFamily: "'Anton', sans-serif",
              textShadow: "4px 4px 8px rgba(0, 0, 0, 0.8)",
            }}
          >
            Contact Us
          </h1>
        </div>
      </div>

      {/* Contact Section */}
      <div
        className="w-full py-16"
        style={{
          background:
            "linear-gradient(to bottom, #F3F3F3 50%, white 50%)",
        }}
      >
        <div className="w-[80%] mx-auto">
          <div className="bg-white rounded-3xl shadow-lg p-8 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
              {/* Contact Form */}
              <div className="flex flex-col">
                <h2
                  className="mb-8 uppercase"
                  style={{
                    fontFamily: "Anton, sans-serif",
                    fontSize: "40px",
                    letterSpacing: "0.5px",
                  }}
                >
                  GET IN TOUCH WITH US
                </h2>
                <form
                  className="flex flex-col flex-1 space-y-6"
                  onSubmit={handleSubmit}
                >
                  {/* First Name and Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="text"
                      placeholder="First name"
                      className="w-full bg-gray-100 border-gray-200 h-14"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      required
                    />
                    <Input
                      type="email"
                      placeholder="Enter Email Address"
                      className="w-full bg-gray-100 border-gray-200 h-14"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <Input
                      type="tel"
                      placeholder="Enter Phone Number"
                      className="w-full bg-gray-100 border-gray-200 h-14"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* City and State */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input
                      type="text"
                      placeholder="Enter City Name"
                      className="w-full bg-gray-100 border-gray-200 h-14"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                    />
                    <Input
                      type="text"
                      placeholder="Enter State name"
                      className="w-full bg-gray-100 border-gray-200 h-14"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                    />
                  </div>

                  {/* Message */}
                  <div className="flex-1 flex flex-col">
                    <Textarea
                      placeholder="Enter Message"
                      className="w-full flex-1 min-h-[180px] bg-gray-100 border-gray-200 resize-none"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-10 py-4 bg-white hover:bg-[#0238A5] rounded-[100px] outline outline-1 outline-offset-[-1px] outline-gray-300 inline-flex justify-center items-center gap-2.5 cursor-pointer group w-full lg:w-1/2 lg:ml-auto disabled:opacity-50 disabled:cursor-not-allowed"
                      style={{
                        transition:
                          "background-color 599ms ease-out",
                      }}
                    >
                      <div
                        className="justify-start text-black group-hover:text-white font-extrabold font-['Plus_Jakarta_Sans'] leading-tight uppercase"
                        style={{
                          transition: "color 599ms ease-out",
                          fontSize: "16px",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {isSubmitting
                          ? "SENDING..."
                          : "SEND MESSAGE"}
                      </div>
                    </button>
                  </div>
                </form>
              </div>

              {/* Contact Info Card */}
              <div className="bg-[#0a1929] text-white rounded-2xl p-8 lg:p-10 flex flex-col">
                <div className="mb-8">
                  <img
                    src={boxerLogo}
                    alt="Boxer"
                    className="h-12 md:h-16 object-contain"
                  />
                </div>

                <h2
                  className="mb-4 uppercase text-2xl md:text-4xl lg:text-5xl"
                  style={{
                    fontFamily: "Anton, sans-serif",
                    lineHeight: "1.1",
                  }}
                >
                  HI! WE ARE ALWAYS HERE TO HELP YOU
                </h2>

                <p
                  className="mb-8 text-gray-300 text-xs md:text-base text-[15px]"
                >
                  Our Technical Team & mechanics are readily
                  available to offer you the best or
                  <br className="hidden md:block" /> maintenance and repair support any day.
                </p>

                <div className="space-y-6 flex-1">
                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 bg-[#0238A5] rounded-full p-2 md:p-3">
                      <MapPin className="w-4 h-4 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p
                        className="text-white"
                        style={{ fontSize: "15px" }}
                      >
                        Garissa Building pipeline along <br />
                        Outering Road near Bara shop
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 bg-[#0238A5] rounded-full p-2 md:p-3">
                      <Phone className="w-4 h-4 md:w-6 md:h-6 text-white" />
                    </div>
                    <div className="text-left">
                      <p
                        className="text-white"
                        style={{ fontSize: "15px" }}
                      >
                        0768 367 293 / 0769 461 451
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 md:gap-4">
                    <div className="flex-shrink-0 bg-[#0238A5] rounded-full p-2 md:p-3">
                      <svg
                        className="w-4 h-4 md:w-6 md:h-6 text-white"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          cx="12"
                          cy="12"
                          r="10"
                          strokeWidth="2"
                        />
                        <path strokeWidth="2" d="M12 6v6l4 2" />
                      </svg>
                    </div>
                    <div className="text-left">
                      <p
                        className="text-white"
                        style={{ fontSize: "15px" }}
                      >
                        Mon - Fri: 08:00AM - 05:00PM Saturday :
                        <br />
                        09:00AM - 02:00PM Sunday : Closed
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Locations Section */}
      <LocationsSection />
    </div>
  );
}