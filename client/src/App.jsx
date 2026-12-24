import { Routes, Route } from "react-router-dom";
import CropInformation from "./pages/CropInformation";
import CropDisease from "./pages/CropDisease";
import Location from "./pages/Location";
import AskForHelp from "./pages/AskForHelp";
import About from "./pages/About";

import { useState } from "react";
import "./App.css";

const translations = {
  bn: {
    home: "হোম",
    search: "ফসল খুঁজুন",
    about: "আমাদের সম্পর্কে",
    heading: "কৃষকের পাশে, প্রযুক্তির সহায়তায়",
    subtitle: "ফসলের সমস্যা খুঁজুন এবং কৃষি বিষয়ক প্রয়োজনীয় তথ্য জানুন।",
    placeholder: "ফসল অথবা সমস্যার নাম লিখুন...",
    searchButton: "সার্চ করুন",
    cropTitle: "ফসল ও সমস্যার তথ্য",
    details: "বিস্তারিত দেখুন",
    description: "ফসল পরিচিতি",
    season: "চাষের মৌসুম",
    problem: "সাধারণ সমস্যা",
    symptoms: "লক্ষণ",
    solution: "সাধারণ করণীয়",
    back: "ফিরে যান",
    noResult: "দুঃখিত! কোনো তথ্য পাওয়া যায়নি।",
    aboutTitle: "আমাদের লক্ষ্য",
    aboutText: "বাংলাদেশের কৃষকদের জন্য সহজে কৃষি বিষয়ক তথ্য পৌঁছে দেওয়া।",
    footer: "© 2026 Smart Krishi Help BD",
  },
  en: {
    home: "Home",
    search: "Crop Search",
    about: "About",
    heading: "Helping Farmers Through Technology",
    subtitle: "Find crop problems and useful agricultural information.",
    placeholder: "Enter crop or problem name...",
    searchButton: "Search",
    cropTitle: "Crop and Problem Information",
    details: "View Details",
    description: "Crop Description",
    season: "Growing Season",
    problem: "Common Problem",
    symptoms: "Symptoms",
    solution: "General Guidance",
    back: "Go Back",
    noResult: "Sorry! No information found.",
    aboutTitle: "Our Mission",
    aboutText: "Making agricultural information accessible to farmers in Bangladesh.",
    footer: "© 2026 Smart Krishi Help BD",
  },
};

const cropData = [
  {
    id: 1,
    crop: "ধান",
    english: "Rice",
    problemBn: "পাতা হলুদ হওয়া",
    problemEn: "Yellowing of leaves",
    symptomsBn: "ধান গাছের পাতায় হলুদভাব দেখা যায়।",
    symptomsEn: "Rice leaves may turn yellow.",
    solutionBn: "মাটির অবস্থা ও পুষ্টির ঘাটতি পরীক্ষা করুন। প্রয়োজনে কৃষি কর্মকর্তার পরামর্শ নিন।",
    solutionEn: "Check soil conditions and possible nutrient deficiencies. Consult an agricultural officer if needed.",
    seasonBn: "আমন, বোরো ও আউশ",
    seasonEn: "Aman, Boro and Aus",
    descriptionBn: "ধান বাংলাদেশের অন্যতম প্রধান খাদ্যশস্য।",
    descriptionEn: "Rice is one of the main food crops in Bangladesh.",
  },
  {
    id: 2,
    crop: "আলু",
    english: "Potato",
    problemBn: "পাতায় দাগ",
    problemEn: "Leaf spots",
    symptomsBn: "আলুর পাতায় বাদামি বা কালচে দাগ দেখা যেতে পারে।",
    symptomsEn: "Brown or dark spots may appear on potato leaves.",
    solutionBn: "আক্রান্ত গাছের লক্ষণ পরীক্ষা করুন এবং কৃষি কর্মকর্তার পরামর্শ নিন।",
    solutionEn: "Examine the affected plants and consult an agricultural officer.",
    seasonBn: "রবি মৌসুম",
    seasonEn: "Rabi season",
    descriptionBn: "আলু বাংলাদেশের একটি গুরুত্বপূর্ণ খাদ্যশস্য।",
    descriptionEn: "Potato is an important food crop in Bangladesh.",
  },
  {
    id: 3,
    crop: "গম",
    english: "Wheat",
    problemBn: "পাতায় হলুদ দাগ",
    problemEn: "Yellow leaf spots",
    symptomsBn: "গমের পাতায় হলুদ বা মরিচার মতো দাগ দেখা যেতে পারে।",
    symptomsEn: "Yellow or rust-like spots may appear on wheat leaves.",
    solutionBn: "রোগের সঠিক কারণ শনাক্ত করতে কৃষি বিশেষজ্ঞের সাহায্য নিন।",
    solutionEn: "Consult an agricultural expert to identify the actual cause.",
    seasonBn: "রবি মৌসুম",
    seasonEn: "Rabi season",
    descriptionBn: "গম বাংলাদেশের একটি গুরুত্বপূর্ণ খাদ্যশস্য।",
    descriptionEn: "Wheat is an important food crop in Bangladesh.",
  },
];

function HomePage() {
  const [language, setLanguage] = useState("bn");
  const [search, setSearch] = useState("");
  const [selectedCrop, setSelectedCrop] = useState(null);

  const t = translations[language];

  const filteredCrops = cropData.filter((item) => {
    const keyword = search.toLowerCase();

    return (
      item.crop.includes(search) ||
      item.english.toLowerCase().includes(keyword) ||
      item.problemBn.includes(search) ||
      item.problemEn.toLowerCase().includes(keyword)
    );
  });

  return (
    <div className="app">
      <nav className="navbar">
        <h2>🌱 Smart Krishi Help BD</h2>

        <div className="nav-links">
          <a href="#home">{t.home}</a>
          <a href="/crops">Crop Information</a>
          <a href="/diseases">Crop Diseases</a>
          <a href="/ask-for-help">কৃষি সহায়তা</a>
          <a href="/location">Select Location</a>
          <a href="about">About Us</a>
          <a href="#search">{t.search}</a>
          <a href="#about">{t.about}</a>

          <button
            className="language-button"
            onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
          >
            {language === "bn" ? "English" : "বাংলা"}
          </button>
        </div>
      </nav>

      <section className="hero" id="home">
        <h1>{t.heading}</h1>
        <p>{t.subtitle}</p>

        <div className="search-box" id="search">
          <input
            type="text"
            placeholder={t.placeholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedCrop(null);
            }}
          />

          <button onClick={() => document.getElementById("results").scrollIntoView()}>
            {t.searchButton}
          </button>
        </div>
      </section>

      <section className="results-section" id="results">
        <h2>{t.cropTitle}</h2>

        <div className="crop-grid">
          {filteredCrops.map((item) => (
            <div className="crop-card" key={item.id}>
              <h3>{language === "bn" ? item.crop : item.english}</h3>

              <p>
                <strong>{t.problem}:</strong>{" "}
                {language === "bn" ? item.problemBn : item.problemEn}
              </p>

              <p>
                <strong>{t.symptoms}:</strong>{" "}
                {language === "bn" ? item.symptomsBn : item.symptomsEn}
              </p>

              <button
                className="details-button"
                onClick={() => {
                  setSelectedCrop(item);
                  document.getElementById("crop-details").scrollIntoView();
                }}
              >
                {t.details}
              </button>
            </div>
          ))}
        </div>

        {filteredCrops.length === 0 && (
          <p className="no-result">{t.noResult}</p>
        )}
      </section>

      {selectedCrop && (
        <section className="details-section" id="crop-details">
          <h2>
            {language === "bn" ? selectedCrop.crop : selectedCrop.english}
          </h2>

          <div className="details-card">
            <h3>{t.description}</h3>
            <p>{language === "bn" ? selectedCrop.descriptionBn : selectedCrop.descriptionEn}</p>

            <h3>{t.season}</h3>
            <p>{language === "bn" ? selectedCrop.seasonBn : selectedCrop.seasonEn}</p>

            <h3>{t.problem}</h3>
            <p>{language === "bn" ? selectedCrop.problemBn : selectedCrop.problemEn}</p>

            <h3>{t.symptoms}</h3>
            <p>{language === "bn" ? selectedCrop.symptomsBn : selectedCrop.symptomsEn}</p>

            <h3>{t.solution}</h3>
            <p>{language === "bn" ? selectedCrop.solutionBn : selectedCrop.solutionEn}</p>

            <button
              className="back-button"
              onClick={() => setSelectedCrop(null)}
            >
              {t.back}
            </button>
          </div>
        </section>
      )}

      <section className="about" id="about">
        <h2>{t.aboutTitle}</h2>
        <p>{t.aboutText}</p>
      </section>

      <footer>
        <p>{t.footer}</p>
      </footer>
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/crops" element={<CropInformation />} />
      <Route path="/diseases" element={<CropDisease />} />
      <Route path="/location" element={<Location />} />
      <Route path="/ask-for-help" element={<AskForHelp />} />
      <Route path="/about" element={<About />} />
    </Routes>
  );
}

export default App;
