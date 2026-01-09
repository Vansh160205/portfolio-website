import { useEffect, useState } from "react";
import { api } from "../lib/api";
import toast from "react-hot-toast";

interface Enquiry {
  _id: string;
  clientName: string;
  projectName: string;
  budget: number;
  createdAt: string;
}

const EnquiryTable = () => {
  const [data, setData] = useState<Enquiry[]>([]);
  const [loading, setLoading] = useState(true);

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

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this enquiry?")) return;
    try {
      await api.delete(`/enquiries/${id}`);
      toast.success("Enquiry deleted");
      setData(prev => prev.filter(item => item._id !== id));
    } catch {
      toast.error("Delete failed");
    }
  };

  useEffect(() => {
    fetchEnquiries();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (!data.length) return <p>No enquiries found</p>;

  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="p-2 border">Client</th>
          <th className="p-2 border">Project</th>
          <th className="p-2 border">Budget</th>
          <th className="p-2 border">Actions</th>
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item._id} className="text-center">
            <td className="border p-2">{item.clientName}</td>
            <td className="border p-2">{item.projectName}</td>
            <td className="border p-2">₹{item.budget}</td>
            <td className="border p-2">
              <button
                onClick={() => handleDelete(item._id)}
                className="text-red-600 hover:underline"
              >
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default EnquiryTable;
