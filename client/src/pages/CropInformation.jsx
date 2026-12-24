
import { useState } from "react";
import "../App.css";

const crops = [
  {
    id: 1,
    bn: "ধান",
    en: "Rice",
    season: "আমন, বোরো ও আউশ",
    seasonEn: "Aman, Boro and Aus",
    description: "বাংলাদেশের অন্যতম প্রধান খাদ্যশস্য।",
    descriptionEn: "One of the main food crops in Bangladesh.",
    image: "https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=600",
  },
  {
    id: 2,
    bn: "আলু",
    en: "Potato",
    season: "রবি মৌসুম",
    seasonEn: "Rabi season",
    description: "বাংলাদেশের গুরুত্বপূর্ণ খাদ্য ও সবজি ফসল।",
    descriptionEn: "An important food and vegetable crop.",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=600",
  },
  {
    id: 3,
    bn: "গম",
    en: "Wheat",
    season: "রবি মৌসুম",
    seasonEn: "Rabi season",
    description: "বাংলাদেশের অন্যতম গুরুত্বপূর্ণ দানাদার ফসল।",
    descriptionEn: "An important cereal crop in Bangladesh.",
    image: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600",
  },
  {
    id: 4,
    bn: "ভুট্টা",
    en: "Maize",
    season: "রবি ও খরিফ মৌসুম",
    seasonEn: "Rabi and Kharif seasons",
    description: "খাদ্য ও পশুখাদ্য হিসেবে ব্যবহৃত হয়।",
    descriptionEn: "Used for food and animal feed.",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=600",
  },
];

function CropInformation() {
  const [language, setLanguage] = useState("bn");
  const [search, setSearch] = useState("");

  const filtered = crops.filter((crop) =>
    `${crop.bn} ${crop.en}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="crop-page">
      <div className="crop-heading">
        <h1>
          {language === "bn" ? "ফসলের তথ্য কেন্দ্র" : "Crop Information Center"}
        </h1>

        <p>
          {language === "bn"
            ? "বাংলাদেশের বিভিন্ন ফসল সম্পর্কে জানুন"
            : "Explore information about different crops in Bangladesh"}
        </p>

        <button
          className="language-button"
          onClick={() => setLanguage(language === "bn" ? "en" : "bn")}
        >
          {language === "bn" ? "English" : "বাংলা"}
        </button>
      </div>

      <div className="crop-search">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={language === "bn" ? "ফসলের নাম লিখুন..." : "Search crops..."}
        />
      </div>

      <div className="information-grid">
        {filtered.map((crop) => (
          <div className="information-card" key={crop.id}>
            <img src={crop.image} alt={crop.en} />

            <div className="information-content">
              <h2>{language === "bn" ? crop.bn : crop.en}</h2>

              <p>
                <strong>
                  {language === "bn" ? "মৌসুম:" : "Season:"}
                </strong>{" "}
                {language === "bn" ? crop.season : crop.seasonEn}
              </p>

              <p>
                {language === "bn" ? crop.description : crop.descriptionEn}
              </p>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="no-result">
          {language === "bn" ? "কোনো ফসল পাওয়া যায়নি।" : "No crops found."}
        </p>
      )}
    </div>
  );
}

export default CropInformation;
