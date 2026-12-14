import { Pencil } from 'lucide-react';
import React from 'react';


const user = {
  initials: "AM",
  name: "Alex Morgan",
  since: "August 2024",
};

const details = [
  { label: "Full Name", value: "Alex Morgan" },
  { label: "Email Address", value: "alex.morgan@example.com" },
  { label: "Phone Number", value: "+1 202 555 0184" },
  { label: "Date of Birth", value: "14 September 1992" },
];

const Details = () => {
    return (
         <section className="w-full border relative border-black bg-white font-sans">
      {/* Header */}
      <div className="border-b border-black px-6 py-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-600">
          Basic information
        </p>
        <h2 className="mt-2 text-xl font-extrabold uppercase tracking-tight text-black">
          Personal details
        </h2>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-4 border-b border-gray-200 px-6 py-5">
        <div className="flex h-[54px] w-[54px] items-center justify-center bg-black text-xl font-extrabold text-white">
          {user.initials}
        </div>

        <div>
          <h3 className="text-lg font-extrabold uppercase tracking-tight text-black">
            {user.name}
          </h3>
          <p className="text-[10px] uppercase tracking-[0.2em] text-gray-400">
            Customer since {user.since}
          </p>
        </div>
      </div>

      {/* Details list */}
      <div className="pb-24">
        {details.map((item) => (
          <div
            key={item.label}
            className="grid grid-cols-[218px_1fr] items-center border-b border-gray-200 px-6 py-4 last:border-b-0"
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gray-400">
              {item.label}
            </p>
            <p className="text-xs font-bold text-black">{item.value}</p>
          </div>
        ))}
      </div>
      <div className="absolute top-2 right-0 m-4 cursor-pointer">
        <Pencil />
      </div>
    </section>
    );
};

export default Details;