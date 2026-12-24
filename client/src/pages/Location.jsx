
import { useState } from "react";
import * as geoData from "bd-geojson";
import "../App.css";

const bd = geoData.default || geoData;

function Location() {
  const [language, setLanguage] = useState("bn");
  const [divisionId, setDivisionId] = useState("");
  const [districtId, setDistrictId] = useState("");
  const [upazilaId, setUpazilaId] = useState("");

  // Get all divisions
  const divisions = bd.getDivisions();

  // Get districts according to selected division
  const districts = divisionId
    ? bd.getDistrictsByDivision(divisionId)
    : [];

  // Get upazilas according to selected district
  const upazilas = districtId
    ? bd.getUpazilasByDistrict(districtId)
    : [];

  const selectedDivision = divisions.find(
    (item) => item.id === divisionId
  );

  const selectedDistrict = districts.find(
    (item) => item.id === districtId
  );

  const selectedUpazila = upazilas.find(
    (item) => item.id === upazilaId
  );

  const getName = (item) =>
    language === "bn" ? item.bn_name : item.name;

  return (
    <div className="location-page">
      <div className="location-heading">
        <h1>
          {language === "bn"
            ? "আপনার এলাকার তথ্য নির্বাচন করুন"
            : "Select Your Location"}
        </h1>

        <p>
          {language === "bn"
            ? "আপনার বিভাগ, জেলা ও উপজেলা নির্বাচন করুন"
            : "Choose your division, district and upazila"}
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

      <div className="location-form">
        <label>
          {language === "bn" ? "বিভাগ" : "Division"}
        </label>

        <select
          value={divisionId}
          onChange={(e) => {
            setDivisionId(e.target.value);
            setDistrictId("");
            setUpazilaId("");
          }}
        >
          <option value="">
            {language === "bn"
              ? "বিভাগ নির্বাচন করুন"
              : "Select Division"}
          </option>

          {divisions.map((item) => (
            <option key={item.id} value={item.id}>
              {getName(item)}
            </option>
          ))}
        </select>

        <label>
          {language === "bn" ? "জেলা" : "District"}
        </label>

        <select
          value={districtId}
          disabled={!divisionId}
          onChange={(e) => {
            setDistrictId(e.target.value);
            setUpazilaId("");
          }}
        >
          <option value="">
            {language === "bn"
              ? "জেলা নির্বাচন করুন"
              : "Select District"}
          </option>

          {districts.map((item) => (
            <option key={item.id} value={item.id}>
              {getName(item)}
            </option>
          ))}
        </select>

        <label>
          {language === "bn" ? "উপজেলা" : "Upazila"}
        </label>

        <select
          value={upazilaId}
          disabled={!districtId}
          onChange={(e) => setUpazilaId(e.target.value)}
        >
          <option value="">
            {language === "bn"
              ? "উপজেলা নির্বাচন করুন"
              : "Select Upazila"}
          </option>

          {upazilas.map((item) => (
            <option key={item.id} value={item.id}>
              {getName(item)}
            </option>
          ))}
        </select>

        {selectedUpazila && (
          <div className="selected-location">
            <h3>
              {language === "bn"
                ? "আপনার নির্বাচিত এলাকা"
                : "Your Selected Location"}
            </h3>

            <p>
              {language === "bn"
                ? `${selectedDivision.bn_name} বিভাগ, ${selectedDistrict.bn_name} জেলা, ${selectedUpazila.bn_name} উপজেলা`
                : `${selectedDivision.name} Division, ${selectedDistrict.name} District, ${selectedUpazila.name} Upazila`}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Location;
