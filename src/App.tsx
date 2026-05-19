import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [leads, setLeads] = useState<any[]>([]);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");

  const fetchLeads = async () => {
  try {
    const response = await axios.get(
      "https://gigflow-smart-leads-dashboard-1-g1sc.onrender.com/api/leads"
    );

    console.log(response.data);

    if (Array.isArray(response.data)) {
      setLeads(response.data);
    } else if (Array.isArray(response.data.leads)) {
      setLeads(response.data.leads);
    } else {
      setLeads([]);
    }
  } catch (error) {
    console.log(error);
    setLeads([]);
  }
};

  const createLead = async () => {
    try {
      await axios.post(
        "http://localhost:5000/api/leads",
        {
          name,
          email,
          company,
          status: "new",
        }
      );

      fetchLeads();

      setName("");
      setEmail("");
      setCompany("");
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (
    id: string,
    status: string
  ) => {
    try {
      await axios.patch(
        `http://localhost:5000/api/leads/${id}`,
        {
          status,
        }
      );

      fetchLeads();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

 return (
  <div className="min-h-screen bg-gray-100 p-10">
    <div className="max-w-6xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <h1 className="text-4xl font-bold text-center text-blue-600 mb-8">
        GigFlow Smart Leads Dashboard 🚀
      </h1>

      <div className="flex flex-wrap gap-4 mb-8 justify-center">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg w-60 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg w-60 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <input
          type="text"
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          className="border border-gray-300 p-3 rounded-lg w-60 focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <button
          onClick={createLead}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
        >
          Add Lead
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-blue-600 text-white">
              <th className="p-4 text-left">
                Name
              </th>

              <th className="p-4 text-left">
                Company
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {Array.isArray(leads) ? (
              leads.map((lead: any) => (
                <tr
                  key={lead._id}
                  className="border-b hover:bg-gray-100"
                >
                  <td className="p-4">
                    {lead.name}
                  </td>

                  <td className="p-4">
                    {lead.company}
                  </td>

                  <td className="p-4">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        lead.status === "qualified"
                          ? "bg-green-100 text-green-700"
                          : "bg-yellow-100 text-yellow-700"
                      }`}
                    >
                      {lead.status}
                    </span>
                  </td>

                  <td className="p-4">
                    <button
                      onClick={() =>
                        updateStatus(
                          lead._id,
                          "qualified"
                        )
                      }
                      className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition"
                    >
                      Mark Qualified
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={4}
                  className="p-4 text-center"
                >
                  No leads found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);