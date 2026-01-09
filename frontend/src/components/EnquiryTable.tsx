import { useEffect, useState } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";
import EnquiryDetailsModal from "./EnquiryDetailsModal";
import EnquiryEditModal from "./EnquiryEditModal";

// Interface for Enquiry data [cite: 21-27]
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
  const [selected, setSelected] = useState<Enquiry | null>(null); // For Details View
  const [editing, setEditing] = useState<Enquiry | null>(null);   // For Edit View

  // READ: Fetch all enquiries [cite: 35, 38]
  const fetchEnquiries = async () => {
    try {
      const res = await api.get("/enquiries");
      setData(res.data);
    } catch {
      toast.error("Failed to load enquiries");
    } finally {
      setLoading(false);
    }
  };

  // DELETE: Remove an enquiry [cite: 40]
  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm("Delete this enquiry?")) return;
    try {
      await api.delete(`/enquiries/${id}`);
      toast.success("Enquiry deleted");
      setData((prev) => prev.filter((item) => item._id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  // UPDATE: Local state sync after edit [cite: 39]
  const handleUpdate = (updated: Enquiry) => {
    setData((prev) =>
      prev.map((item) => (item._id === updated._id ? updated : item))
    );
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading enquiries...</div>;
  if (!data.length) return <div className="p-10 text-center text-gray-500">No enquiries found.</div>;

  return (
    <div className="bg-white border rounded-lg shadow-sm overflow-hidden">
      {/* Requirement: Tabular format [cite: 33] */}
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 text-gray-700 uppercase text-xs border-b">
          <tr>
            <th className="px-6 py-4">Client</th>
            <th className="px-6 py-4">Project</th>
            <th className="px-6 py-4">Budget</th>
            <th className="px-6 py-4 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y">
          {data.map((item) => (
            <tr
              key={item._id}
              onClick={() => setSelected(item)} // READ: Open details [cite: 41-42]
              className="hover:bg-gray-50 cursor-pointer transition-colors"
            >
              <td className="px-6 py-4 font-medium text-gray-900">{item.clientName}</td>
              <td className="px-6 py-4">{item.projectName}</td>
              <td className="px-6 py-4">₹{item.budget.toLocaleString()}</td>
              <td className="px-6 py-4 text-right space-x-4">
                {/* UPDATE: Trigger edit modal [cite: 39] */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setEditing(item);
                  }}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Edit
                </button>
                {/* DELETE: Trigger delete [cite: 40] */}
                <button
                  onClick={(e) => handleDelete(e, item._id)}
                  className="text-red-600 hover:text-red-800 font-medium"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Details View Modal [cite: 41] */}
      {selected && (
        <EnquiryDetailsModal
          enquiry={selected}
          onClose={() => setSelected(null)}
        />
      )}

      {/* Edit Form Modal [cite: 39] */}
      {editing && (
        <EnquiryEditModal
          enquiry={editing}
          onClose={() => setEditing(null)}
          onUpdated={handleUpdate}
        />
      )}
    </div>
  );
};

export default EnquiryTable;