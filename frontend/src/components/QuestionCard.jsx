import React from "react";

const QuestionCard = ({ question, options, selectedIndex, onSelect }) => {
  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <p className="font-semibold text-lg mb-4">{question}</p>

      <div className="flex flex-col gap-3">
        {options.map((opt, idx) => (
          <label
            key={idx}
            className={`cursor-pointer rounded-lg p-3 border flex items-center gap-3 hover:bg-gray-50
              ${
                selectedIndex === idx
                  ? "bg-blue-50 border-blue-300"
                  : "bg-white border-gray-200"
              }`}
          >
            <input
              type="radio"
              checked={selectedIndex === idx}
              onChange={() => onSelect(idx)}
              className="w-4 h-4"
            />
            <span className="text-sm">{opt}</span>
          </label>
        ))}
      </div>
    </div>
  );
};

export default QuestionCard;
