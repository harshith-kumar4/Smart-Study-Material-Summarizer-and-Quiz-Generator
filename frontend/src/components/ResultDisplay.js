import React from "react";

const ResultDisplay = ({ summary, quiz }) => {
  return (
    <div className="mt-8 text-left">
      <div className="mb-6 bg-secondary/10 p-4 rounded-xl">
        <h2 className="text-xl font-bold text-secondary mb-2">Summary</h2>
        <p className="text-gray-700 leading-relaxed">{summary}</p>
      </div>

      <div className="bg-accent/10 p-4 rounded-xl">
        <h2 className="text-xl font-bold text-accent mb-3">Generated Quiz</h2>
        <div className="space-y-4">
          {quiz.map((item, index) => (
            <div key={index} className="p-3 bg-surface rounded-lg shadow-sm hover:shadow-md transition">
              <p className="font-semibold text-gray-800">
                Q{index + 1}. {item.question}
              </p>
              
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ResultDisplay;
