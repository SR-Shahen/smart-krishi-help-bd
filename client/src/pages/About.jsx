
import { useState } from "react";
import "../App.css";

function About() {
  const [language, setLanguage] = useState("bn");
  const [sent, setSent] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <div className="about-page">
      <div className="about-header">
        <h1>{language === "bn" ? "আমাদের সম্পর্কে" : "About Us"}</h1>
        <p>
          {language === "bn"
            ? "কৃষকের পাশে, প্রযুক্তির মাধ্যমে"
            : "Supporting farmers through technology"}
        </p>

        <button
          className="language-button"
          onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
        >
          {language === "bn" ? "English" : "বাংলা"}
        </button>
      </div>

      <section className="about-section">
        <h2>{language === "bn" ? "Smart Krishi Help BD কী?" : "What is Smart Krishi Help BD?"}</h2>
        <p>
          {language === "bn"
            ? "Smart Krishi Help BD একটি শিক্ষামূলক কৃষি সহায়তা প্ল্যাটফর্ম। এখানে কৃষকরা বিভিন্ন ফসল, সাধারণ রোগ ও সমস্যা এবং প্রাথমিক সমাধান সম্পর্কে তথ্য পেতে পারবেন।"
            : "Smart Krishi Help BD is an educational agricultural support platform. Farmers can explore information about crops, common diseases, problems and general guidance."}
        </p>
      </section>

      <section className="about-section">
        <h2>{language === "bn" ? "আমাদের লক্ষ্য" : "Our Mission"}</h2>
        <p>
          {language === "bn"
            ? "বাংলাদেশের কৃষকদের জন্য সহজে ব্যবহারযোগ্য বাংলা ও ইংরেজি কৃষি তথ্যের ব্যবস্থা করা।"
            : "To make useful agricultural information accessible to Bangladeshi farmers in Bengali and English."}
        </p>
      </section>

      <section className="about-section">
        <h2>{language === "bn" ? "যোগাযোগ করুন" : "Contact Us"}</h2>

        <form className="about-form" onSubmit={handleSubmit}>
          <label>{language === "bn" ? "আপনার নাম" : "Your Name"}</label>
          <input
            name="name"
            value={form.name}
            onChange={updateForm}
            required
          />

          <label>{language === "bn" ? "ইমেইল" : "Email"}</label>
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateForm}
            required
          />

          <label>{language === "bn" ? "আপনার বার্তা" : "Your Message"}</label>
          <textarea
            name="message"
            value={form.message}
            onChange={updateForm}
            rows="4"
            required
          />

          <button type="submit" className="help-submit">
            {language === "bn" ? "বার্তা পাঠান" : "Send Message"}
          </button>

          {sent && (
            <p className="help-message">
              {language === "bn"
                ? "Demo: আপনার বার্তা গ্রহণ করা হয়েছে।"
                : "Demo: Your message has been received."}
            </p>
          )}

          <p className="help-note">
            {language === "bn"
              ? "এটি Demo Contact Form। এখনো কোনো বার্তা ডাটাবেজে সংরক্ষিত হয় না।"
              : "This is a demo contact form. Messages are not stored yet."}
          </p>
        </form>
      </section>
    </div>
  );
}

export default About;
