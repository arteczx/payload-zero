import React from 'react';

const mockAdvisories = [
  {
    id: "ZP-2024-001",
    date: "2024-02-14",
    title: "Remote Code Execution in Avionics Bus Controller",
    severity: "CRITICAL",
    cvss: "9.8"
  },
  {
    id: "ZP-2024-002",
    date: "2024-01-22",
    title: "Side-Channel Key Extraction in Mil-Spec FPGA",
    severity: "HIGH",
    cvss: "7.5"
  },
  {
    id: "ZP-2023-099",
    date: "2023-11-05",
    title: "Authentication Bypass in Industrial Drone Firmware",
    severity: "CRITICAL",
    cvss: "9.1"
  },
  {
    id: "ZP-2023-084",
    date: "2023-09-12",
    title: "Buffer Overflow in Satellite Uplink Protocol",
    severity: "MEDIUM",
    cvss: "5.3"
  }
];

const Advisories = () => {
  return (
    <section id="advisories" className="py-20 px-4 md:px-8 border-t border-zp-gray max-w-5xl mx-auto">
      <div className="flex items-center mb-8">
         <span className="text-zp-terminal mr-2">&gt;</span>
         <h2 className="text-xl text-white font-bold tracking-wider">RESEARCH ADVISORIES</h2>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-zp-gray text-xs text-zp-light-gray uppercase tracking-wider">
              <th className="py-3 px-2">ID</th>
              <th className="py-3 px-2">Date</th>
              <th className="py-3 px-2">Title</th>
              <th className="py-3 px-2 text-right">Severity</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            {mockAdvisories.map((advisory) => (
              <tr key={advisory.id} className="border-b border-zp-gray hover:bg-zp-gray/20 transition-colors duration-150 group cursor-pointer">
                <td className="py-4 px-2 text-zp-terminal font-bold group-hover:underline">{advisory.id}</td>
                <td className="py-4 px-2 text-zp-light-gray">{advisory.date}</td>
                <td className="py-4 px-2 text-white">{advisory.title}</td>
                <td className="py-4 px-2 text-right">
                  <span className={`inline-block px-2 py-1 text-xs border ${
                    advisory.severity === 'CRITICAL' ? 'border-red-500 text-red-500' :
                    advisory.severity === 'HIGH' ? 'border-orange-500 text-orange-500' :
                    'border-yellow-500 text-yellow-500'
                  }`}>
                    {advisory.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="mt-8 text-center">
        <button className="text-xs text-zp-light-gray border border-zp-gray px-6 py-2 hover:border-zp-terminal hover:text-zp-terminal transition-all duration-300">
          VIEW ARCHIVE
        </button>
      </div>
    </section>
  );
};

export default Advisories;
