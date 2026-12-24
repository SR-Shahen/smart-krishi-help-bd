
import { useState } from "react";
import * as geoData from "bd-geojson";
import "../App.css";

const bd = geoData.default || geoData;

function AskForHelp() {
  const [language, setLanguage] = useState("bn");
  const [divisionId, setDivisionId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [upazilaId, setUpazilaId] = useState("");
  const [form, setForm] = useState({
    farmerName: "",
    mobile: "",
    crop: "",
    problem: "",
  });
  const [image, setImage] = useState(null);
  const [message, setMessage] = useState("");

  const divisions = bd.getDivisions();
  const districts = divisionId
    ? bd.getDistrictsByDivision(divisionId)
    : [];
  const upazilas = districtId
    ? bd.getUpazilasByDistrict(districtId)
    : [];

  const t = (bn, en) => language === "bn" ? bn : en;

  const updateForm = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!divisionId || !districtId || !upazilaId) {
      setMessage(t("দয়া করে বিভাগ, জেলা ও উপজেলা নির্বাচন করুন।", "Please select your division, district and upazila."));
      return;
    }

    setMessage(
      t(
        "আপনার আবেদনটি Demo হিসেবে গ্রহণ করা হয়েছে। Backend যুক্ত হলে এটি সংরক্ষণ করা হবে।",
        "Your demo request is ready. It will be saved after backend integration."
      )
    );
  };

  return (
    <div className="help-page">
      <div className="help-heading">
        <h1>{t("কৃষি সহায়তা আবেদন", "Ask for Agricultural Help")}</h1>
        <p>
          {t(
            "আপনার ফসলের সমস্যার বিবরণ দিয়ে সাহায্যের আবেদন করুন।",
            "Describe your crop problem to request assistance."
          )}
        </p>
        <button
          type="button"
          className="language-button"
          onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
        >
          {language === "bn" ? "English" : "বাংলা"}
        </button>
      </div>

      <form className="help-form" onSubmit={handleSubmit}>
        <label>{t("কৃষকের নাম", "Farmer Name")}</label>
        <input
          name="farmerName"
          value={form.farmerName}
          onChange={updateForm}
          placeholder={t("আপনার নাম লিখুন", "Enter your name")}
          required
        />

        <label>{t("মোবাইল নম্বর", "Mobile Number")}</label>
        <input
          name="mobile"
          type="tel"
          value={form.mobile}
          onChange={updateForm}
          placeholder={t("মোবাইল নম্বর লিখুন", "Enter mobile number")}
          required
        />

        <h3>{t("আপনার এলাকার তথ্য", "Your Location")}</h3>

        <label>{t("বিভাগ", "Division")}</label>
        <select
          value={divisionId}
          onChange={(e) => {
            setDivisionId(e.target.value);
            setDistrictId("");
            setUpazilaId("");
          }}
          required
        >
          <option value="">{t("বিভাগ নির্বাচন করুন", "Select Division")}</option>
          {divisions.map((item) => (
            <option key={item.id} value={item.id}>
              {language === "bn" ? item.bn_name : item.name}
            </option>
          ))}
        </select>

        <label>{t("জেলা", "District")}</label>
        <select
          value={districtId}
          disabled={!divisionId}
          onChange={(e) => {
            setDistrictId(e.target.value);
            setUpazilaId("");
          }}
          required
        >
          <option value="">{t("জেলা নির্বাচন করুন", "Select District")}</option>
          {districts.map((item) => (
            <option key={item.id} value={item.id}>
              {language === "bn" ? item.bn_name : item.name}
            </option>
          ))}
        </select>

        <label>{t("উপজেলা", "Upazila")}</label>
        <select
          value={upazilaId}
          disabled={!districtId}
          onChange={(e) => setUpazilaId(e.target.value)}
          required
        >
          <option value="">{t("উপজেলা নির্বাচন করুন", "Select Upazila")}</option>
          {upazilas.map((item) => (
            <option key={item.id} value={item.id}>
              {language === "bn" ? item.bn_name : item.name}
            </option>
          ))}
        </select>

        <label>{t("কোন ফসলের সমস্যা?", "Which Crop?")}</label>
        <select
          name="crop"
          value={form.crop}
          onChange={updateForm}
          required
        >
          <option value="">{t("ফসল নির্বাচন করুন", "Select Crop")}</option>
          <option value="Rice">{t("ধান", "Rice")}</option>
          <option value="Potato">{t("আলু", "Potato")}</option>
          <option value="Wheat">{t("গম", "Wheat")}</option>
          <option value="Maize">{t("ভুট্টা", "Maize")}</option>
          <option value="Other">{t("অন্যান্য", "Other")}</option>
        </select>

        <label>{t("সমস্যার বিস্তারিত বিবরণ", "Describe the Problem")}</label>
        <textarea
          name="problem"
          value={form.problem}
          onChange={updateForm}
          placeholder={t(
            "ফসলের কী সমস্যা হচ্ছে বিস্তারিত লিখুন...",
            "Describe what is happening to your crop..."
          )}
          rows="5"
          required
        />

        <label>{t("সমস্যার ছবি (ঐচ্ছিক)", "Problem Image (Optional)")}</label>
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0] || null)}
        />
        {image && <p>{t("নির্বাচিত ছবি:", "Selected image:")} {image.name}</p>}

        <button type="submit" className="help-submit">
          {t("আবেদন জমা দিন", "Submit Request")}
        </button>

        {message && <p className="help-message">{message}</p>}
      </form>
    </div>
  );
}

export default AskForHelp;
