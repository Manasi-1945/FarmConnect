function About() {
  const objectives = [
    {
      title: "Direct Market Access",
      desc: "Farmers directly sell their produce to wholesale buyers without intermediaries."
    },
    {
      title: "Fair Pricing",
      desc: "Balanced pricing ensures farmers earn justified margins while buyers save costs."
    },
    {
      title: "Efficient Supply Chain",
      desc: "Real-time ordering and status tracking minimize delays and post-harvest losses."
    },
    {
      title: "Employment Opportunities",
      desc: "Engaging local transporters builds a structured rural agri-logistics network."
    },
    {
      title: "User-Friendly Platform",
      desc: "Simple, responsive interfaces built for easy adoption across devices."
    },
    {
      title: "Increased Farmer Profitability",
      desc: "Expanded market reach and reduced selling costs empower farming communities."
    }
  ];

  const team = [
    { roll: "27", name: "Aditya Tiwade", prn: "2324000285" },
    { roll: "65", name: "Richa Bajari", prn: "2324000731" },
    { roll: "69", name: "Swarda Naik", prn: "2324001048" },
    { roll: "72", name: "Manasi Khade", prn: "2425010015" }
  ];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 space-y-12">
      {/* Overview */}
      <section className="text-center">
        <h1 className="text-3xl font-bold text-green-700 mb-3">
          About FarmConnect
        </h1>
        <p className="text-sm sm:text-base text-gray-700 leading-relaxed max-w-3xl mx-auto">
          <strong>FarmConnect</strong> is a MERN stack (MongoDB, Express.js, React.js,
          Node.js) e-commerce platform designed to bridge the gap between farmers,
          wholesale buyers, and transporters. By eliminating middlemen, it delivers
          transparent pricing, real-time inventory management, secure ordering, and
          coordinated delivery tracking.
        </p>
      </section>

      {/* Objectives */}
      <section id="objectives">
        <h2 className="text-xl font-bold text-gray-900 mb-5">Key Objectives</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {objectives.map((obj, idx) => (
            <div
              key={obj.title}
              className="bg-green-50/70 border border-green-100 rounded-xl p-5"
            >
              <span className="text-xs font-bold text-green-700">0{idx + 1}</span>
              <h3 className="font-bold text-gray-900 mt-1 mb-2 text-sm">
                {obj.title}
              </h3>
              <p className="text-xs text-gray-600 leading-relaxed">{obj.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Flow Summary */}
      <section className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Role Workflow</h2>
        <div className="grid md:grid-cols-3 gap-4 text-xs text-gray-700">
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-green-700 mb-2">Farmer</h3>
            <ul className="space-y-1 list-disc list-inside">
              <li>Add &amp; update crops</li>
              <li>Check &amp; confirm orders</li>
              <li>Receive payments</li>
              <li>Update / report problems</li>
            </ul>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-green-700 mb-2">Buyer / Wholesaler</h3>
            <ul className="space-y-1 list-disc list-inside">
              <li>Search &amp; apply filters</li>
              <li>Compare same crop across farmers</li>
              <li>Manage cart &amp; promo codes</li>
              <li>Place orders via COD or UPI</li>
            </ul>
          </div>
          <div className="border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-green-700 mb-2">Transporter</h3>
            <ul className="space-y-1 list-disc list-inside">
              <li>Receive order notifications</li>
              <li>Accept available pickups</li>
              <li>Supply &amp; track products</li>
              <li>Update live delivery status</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Project Team */}
      <section className="bg-white border border-gray-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-gray-900 mb-1">Project Team</h2>
        <p className="text-xs text-gray-500 mb-5">
          Department of Computer Science &amp; Engineering (AIML &amp; Data Science) ·
          KIT&apos;s College of Engineering (Autonomous), Kolhapur · Guided by Mr.
          Deepak Dattawadkar
        </p>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100 text-left text-xs uppercase text-gray-600">
              <tr>
                <th className="px-4 py-3">Roll No</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">PRN No</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-xs">
              {team.map((member) => (
                <tr key={member.prn}>
                  <td className="px-4 py-3 font-medium">{member.roll}</td>
                  <td className="px-4 py-3 font-semibold text-gray-900">
                    {member.name}
                  </td>
                  <td className="px-4 py-3 text-gray-600">{member.prn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default About;
