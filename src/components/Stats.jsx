import React from 'react';

const Stats = () => {
  const stats = [
    { label: "Years Experience", value: "1+" },
    { label: "Projects Shipped", value: "10+" },
    { label: "Tech Stack Tools", value: "15+" }
  ];

  return (
    <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 gs-reveal text-gray-400 text-sm font-medium border-t border-white/10 pt-10 w-full max-w-4xl mx-auto">
      {stats.map((stat, i) => (
        <div key={i} className="flex flex-col items-center gap-2">
          <span className="text-3xl font-display font-bold text-white">{stat.value}</span>
          <span className="uppercase tracking-widest text-xs">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};

export default Stats;