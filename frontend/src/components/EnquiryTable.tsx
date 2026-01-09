import { useEffect, useState } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";
import EnquiryDetailsModal from "./EnquiryDetailsModal";

// Interface matching your Backend and Zod schema
interface Enquiry {
  _id: string;
  clientName: string;
  projectName: string;
  phoneNumber: string;
  description: string;
  budget: number;
  relevantLinks: string[];
  createdAt: string;
}

const EnquiryTable = () => {
  const [data, setData] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  // Requirement: Read (list view) [cite: 38]
  const fetchEnquiries = async () => {
    try {
      const res = await api.get("/enquiries");
      setData(res.data);
    } catch (error) {
      toast.error("Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  };

  // Requirement: Delete (remove enquiry) [cite: 40]
  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation(); // Prevents the modal from opening when clicking delete
    if (!confirm("Are you sure you want to delete this enquiry?")) return;
    
    try {
      await api.delete(`/enquiries/${id}`);
      toast.success("Enquiry deleted successfully");
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch (error) {
      toast.error("Delete operation failed");
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center p-10">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!data.length) {
    return (
      <div className="text-center p-10 bg-gray-50 rounded-lg border">
        <p className="text-gray-500">No enquiries found. Check back later!</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto border rounded-lg shadow-sm bg-white">
      {/* Requirement: Display all enquiries in a tabular format [cite: 33] */}
      <table className="w-full text-sm text-left text-gray-500">
        <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b">
          <tr>
            <th className="px-6 py-4">Client</th>
            <th className="px-6 py-4">Project</th>
            <th className="px-6 py-4">Budget</th>
            <th className="px-6 py-4">Date</th>
            <th className="px-6 py-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item) => (
            <tr
              key={item._id}
              onClick={() => setSelectedEnquiry(item)} // Requirement: Open popup on row click [cite: 42]
              className="border-b hover:bg-blue-50/50 cursor-pointer transition-colors"
            >
              <td className="px-6 py-4 font-medium text-gray-900">{item.clientName}</td>
              <td className="px-6 py-4">{item.projectName}</td>
              <td className="px-6 py-4">₹{item.budget.toLocaleString()}</td>
              <td className="px-6 py-4">{new Date(item.createdAt).toLocaleDateString()}</td>
              <td className="px-6 py-4 text-center">
                <button
                  onClick={(e) => handleDelete(e, item._id)}
                  className="text-red-600 hover:text-red-800 font-medium transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Requirement: Enquiry Details Popup  */}
      {selectedEnquiry && (
        <EnquiryDetailsModal
          enquiry={selectedEnquiry}
          onClose={() => setSelectedEnquiry(null)}
        />
      )}
    </div>
  );
};

export default EnquiryTable;