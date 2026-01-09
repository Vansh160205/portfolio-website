import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquiryFormSchema, type EnquiryFormValues } from "../lib/validators/enquiry";
import { api } from "../lib/api";
import toast from "react-hot-toast";

interface Props {
  enquiry: any;
  onClose: () => void;
  onUpdated: (data: any) => void;
}

const EnquiryEditModal = ({ enquiry, onClose, onUpdated }: Props) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      clientName: enquiry.clientName,
      projectName: enquiry.projectName,
      phoneNumber: enquiry.phoneNumber,
      description: enquiry.description,
      budget: enquiry.budget,
      relevantLinks: enquiry.relevantLinks?.join(", ") || ""
    }
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      const payload = {
        ...data,
        relevantLinks: data.relevantLinks
          ? data.relevantLinks.split(",").map(l => l.trim())
          : []
      };

      const res = await api.put(`/enquiries/${enquiry._id}`, payload);
      toast.success("Enquiry updated");
      onUpdated(res.data);
      onClose();
    } catch {
      toast.error("Update failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-6 rounded-lg w-full max-w-lg space-y-3"
      >
        <h3 className="text-xl font-bold">Edit Enquiry</h3>

        <div>
          <input 
            {...register("clientName")} 
            placeholder="Client Name"
            className="w-full px-3 py-2 border rounded"
          />
          {errors.clientName && (
            <p className="text-red-500 text-sm mt-1">{errors.clientName.message}</p>
          )}
        </div>

        <div>
          <input 
            {...register("projectName")} 
            placeholder="Project Name"
            className="w-full px-3 py-2 border rounded"
          />
          {errors.projectName && (
            <p className="text-red-500 text-sm mt-1">{errors.projectName.message}</p>
          )}
        </div>

        <div>
          <input 
            {...register("phoneNumber")} 
            placeholder="Phone Number"
            className="w-full px-3 py-2 border rounded"
          />
          {errors.phoneNumber && (
            <p className="text-red-500 text-sm mt-1">{errors.phoneNumber.message}</p>
          )}
        </div>

        <div>
          <textarea 
            {...register("description")} 
            placeholder="Description"
            className="w-full px-3 py-2 border rounded min-h-[80px]"
          />
          {errors.description && (
            <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>
          )}
        </div>

        <div>
          <input 
            {...register("budget", { valueAsNumber: true })} 
            type="number"
            placeholder="Budget"
            className="w-full px-3 py-2 border rounded"
          />
          {errors.budget && (
            <p className="text-red-500 text-sm mt-1">{errors.budget.message}</p>
          )}
        </div>

        <div>
          <input 
            {...register("relevantLinks")} 
            placeholder="Relevant Links (comma separated)"
            className="w-full px-3 py-2 border rounded"
          />
          {errors.relevantLinks && (
            <p className="text-red-500 text-sm mt-1">{errors.relevantLinks.message}</p>
          )}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <button 
            type="button" 
            onClick={onClose}
            className="px-4 py-2 border rounded hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
          >
            {isSubmitting ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EnquiryEditModal;