
import { useState } from "react";
import "../App.css";

const diseases = [
  {
    id: 1,
    cropBn: "ধান",
    cropEn: "Rice",
    nameBn: "ধানের ব্লাস্ট রোগ",
    nameEn: "Rice Blast",
    symptomsBn: "পাতায় চোখের মতো দাগ দেখা যেতে পারে।",
    symptomsEn: "Eye-shaped spots may appear on leaves.",
    adviceBn: "আক্রান্ত গাছ পর্যবেক্ষণ করুন এবং স্থানীয় কৃষি কর্মকর্তার পরামর্শ নিন।",
    adviceEn: "Monitor affected plants and consult a local agricultural officer.",
  },
  {
    id: 2,
    cropBn: "আলু",
    cropEn: "Potato",
    nameBn: "আলুর লেট ব্লাইট",
    nameEn: "Potato Late Blight",
    symptomsBn: "পাতায় বাদামি বা কালচে দাগ দেখা যেতে পারে।",
    symptomsEn: "Brown or dark spots may appear on leaves.",
    adviceBn: "আক্রান্ত গাছ পর্যবেক্ষণ করুন এবং কৃষি বিশেষজ্ঞের পরামর্শ নিন।",
    adviceEn: "Monitor affected plants and seek agricultural expert advice.",
  },
  {
    id: 3,
    cropBn: "গম",
    cropEn: "Wheat",
    nameBn: "গমের মরিচা রোগ",
    nameEn: "Wheat Rust",
    symptomsBn: "পাতায় কমলা বা বাদামি রঙের দাগ দেখা যেতে পারে।",
    symptomsEn: "Orange or brown spots may appear on leaves.",
    adviceBn: "রোগের বিস্তার পর্যবেক্ষণ করুন এবং স্থানীয় কৃষি কর্মকর্তার সঙ্গে যোগাযোগ করুন।",
    adviceEn: "Monitor disease spread and contact a local agricultural officer.",
  },
];

function CropDisease() {
  const [language, setLanguage] = useState("bn");
  const [search, setSearch] = useState("");
  const [selectedCrop, setSelectedCrop] = useState("all");

  const filtered = diseases.filter((disease) => {
    const matchesSearch = [
      disease.nameBn,
      disease.nameEn,
      disease.cropBn,
      disease.cropEn,
    ]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCrop =
      selectedCrop === "all" ||
      (language === "bn"
        ? disease.cropBn === selectedCrop
        : disease.cropEn === selectedCrop);

    return matchesSearch && matchesCrop;
  });

  return (
    <div className="disease-page">
      <div className="disease-heading">
        <h1>
          {language === "bn"
            ? "ফসলের রোগ ও সমস্যা"
            : "Crop Diseases & Problems"}
        </h1>

        <p>
          {language === "bn"
            ? "বিভিন্ন ফসলের সাধারণ রোগ ও লক্ষণ সম্পর্কে জানুন"
            : "Learn about common crop diseases and symptoms"}
        </p>

        <button
          className="language-button"
          onClick={() =>
            setLanguage(language === "bn" ? "en" : "bn")
          }
        >
          {language === "bn" ? "English" : "বাংলা"}
        </button>
      </div>

      <div className="disease-filters">
        <input
          type="text"
          placeholder={
            language === "bn"
              ? "রোগ বা ফসলের নাম লিখুন..."
              : "Search disease or crop..."
          }
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedCrop}
          onChange={(e) => setSelectedCrop(e.target.value)}
        >
          <option value="all">
            {language === "bn" ? "সব ফসল" : "All Crops"}
          </option>
          <option value={language === "bn" ? "ধান" : "Rice"}>
            {language === "bn" ? "ধান" : "Rice"}
          </option>
          <option value={language === "bn" ? "আলু" : "Potato"}>
            {language === "bn" ? "আলু" : "Potato"}
          </option>
          <option value={language === "bn" ? "গম" : "Wheat"}>
            {language === "bn" ? "গম" : "Wheat"}
          </option>
        </select>
      </div>

      <div className="disease-grid">
        {filtered.map((disease) => (
          <div className="disease-card" key={disease.id}>
            <div className="disease-content">
              <span className="crop-tag">
                {language === "bn"
                  ? disease.cropBn
                  : disease.cropEn}
              </span>

              <h2>
                {language === "bn"
                  ? disease.nameBn
                  : disease.nameEn}
              </h2>

              <p>
                <strong>
                  {language === "bn" ? "লক্ষণ:" : "Symptoms:"}
                </strong>{" "}
                {language === "bn"
                  ? disease.symptomsBn
                  : disease.symptomsEn}
              </p>

              <p>
                <strong>
                  {language === "bn"
                    ? "প্রাথমিক পরামর্শ:"
                    : "General Guidance:"}
                </strong>{" "}
                {language === "bn"
                  ? disease.adviceBn
                  : disease.adviceEn}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-result">
          {language === "bn"
            ? "কোনো তথ্য পাওয়া যায়নি।"
            : "No information found."}
        </p>
      )}

      <p className="disease-note">
        {language === "bn"
          ? "দ্রষ্টব্য: এখানে দেওয়া তথ্য সাধারণ শিক্ষামূলক নমুনা। সঠিক রোগ শনাক্তকরণ ও ব্যবস্থাপনার জন্য কৃষি বিশেষজ্ঞের পরামর্শ নিন।"
          : "Note: This is general educational sample information. Consult an agricultural expert for diagnosis and management."}
      </p>
    </div>
  );
}

export default CropDisease;
