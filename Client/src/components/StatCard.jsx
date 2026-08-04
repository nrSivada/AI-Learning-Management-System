import React from "react";

const StatCard = ({ title, value, subtitle, icon, bgColor }) => {
  return (
    <div
      className={`${bgColor} rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
    >
      <div className="flex justify-between items-center">

        <div>

          <p className="text-white/80 text-sm">
            {title}
          </p>

          <h2 className="text-3xl font-bold text-white mt-2">
            {value}
          </h2>

          <p className="text-white/70 text-sm mt-2">
            {subtitle}
          </p>

        </div>

        <div className="bg-white/20 p-4 rounded-xl">
          {icon}
        </div>

      </div>
    </div>
  );
};

export default StatCard;