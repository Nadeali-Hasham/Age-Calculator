"use client";
import React, { useState } from "react";

interface Age {
  years: number;
  months: number;
  days: number;
}

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState("");
  const [age, setAge] = useState<Age | null>(null);

  const calculateAge = () => {
    const birth = new Date(birthDate);
    const today = new Date();
    const yearsDiff = today.getFullYear() - birth.getFullYear();
    const monthsDiff = today.getMonth() - birth.getMonth();
    const daysDiff = today.getDate() - birth.getDate();

    let ageInYears = yearsDiff;
    let ageInMonths = monthsDiff;
    let ageInDays = daysDiff;

    if (daysDiff < 0) {
      const lastMonth = new Date(
        today.getFullYear(),
        today.getMonth() - 1,
        birth.getDate(),
      );
      ageInMonths -= 1;
      ageInDays = Math.floor(
        (today.getTime() - lastMonth.getTime()) / (1000 * 60 * 60 * 24),
      );
    }

    if (monthsDiff < 0) {
      ageInYears -= 1;
      ageInMonths += 12;
    }

    setAge({ years: ageInYears, months: ageInMonths, days: ageInDays });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-500 to-orange-400 p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-gray-800 mb-3">
          Age Calculator
        </h1>
        <p className="text-center text-gray-600 mb-8">
          Calculate your age in years, months, and days!
        </p>

        <div className="mb-6">
          <label
            htmlFor="birthdate"
            className="block text-sm font-semibold text-gray-700 mb-2"
          >
            Select Your Birth Date
          </label>
          <input
            type="date"
            id="birthdate"
            value={birthDate}
            onChange={(e) => {
              if (e.target.value.length <= 10) {
                setBirthDate(e.target.value);
              }
            }}
            max={new Date().toISOString().split("T")[0]}
            min="1900-01-01"
            className="w-full p-3 text-black border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-transparent"
          />
        </div>

        <button
          onClick={calculateAge}
          disabled={!birthDate}
          className={`w-full py-3 px-4 rounded-lg font-semibold transition-all duration-300 ${
            birthDate
              ? "bg-pink-500 hover:bg-pink-600 text-white shadow-md hover:shadow-lg cursor-pointer"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Calculate Age
        </button>

        {age && (
          <div className="mt-8 p-6 bg-gradient-to-r from-pink-100 to-orange-100 rounded-xl">
            <h2 className="text-xl font-semibold text-gray-800 mb-3 text-center">
              Your Age is:
            </h2>
            <p className="text-2xl font-bold text-center text-pink-600">
              {age.years} years, {age.months} months, {age.days} days
            </p>
          </div>
        )}

        {!age && birthDate && (
          <div className="mt-8 p-4 bg-gray-100 rounded-lg text-center text-gray-500">
            Click Calculate Age to see your result
          </div>
        )}
      </div>
    </div>
  );
};

export default AgeCalculator;
