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

const inputClass = "w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-gray-900 placeholder-gray-400";
const labelClass = "block text-sm font-medium text-gray-700 mb-1.5";
const errorClass = "text-red-500 text-xs mt-1.5 flex items-center gap-1";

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
      toast.success("Enquiry updated successfully");
      onUpdated(res.data);
      onClose();
    } catch {
      toast.error("Failed to update enquiry");
    }
  };

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center z-50 p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit(onSubmit)}
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between">
          <h3 className="text-xl font-bold text-gray-900">Edit Enquiry</h3>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full text-gray-400 hover:text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Form Content */}
        <div className="p-6 space-y-5">
          <div>
            <label className={labelClass}>Client Name</label>
            <input 
              {...register("clientName")} 
              placeholder="Enter client name"
              className={inputClass}
            />
            {errors.clientName && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.clientName.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Project Name</label>
            <input 
              {...register("projectName")} 
              placeholder="Enter project name"
              className={inputClass}
            />
            {errors.projectName && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.projectName.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Phone Number</label>
            <input 
              {...register("phoneNumber")} 
              placeholder="Enter phone number"
              className={inputClass}
            />
            {errors.phoneNumber && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.phoneNumber.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Description</label>
            <textarea 
              {...register("description")} 
              placeholder="Enter project description"
              rows={4}
              className={`${inputClass} resize-none`}
            />
            {errors.description && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.description.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Budget (₹)</label>
            <input 
              {...register("budget", { valueAsNumber: true })} 
              type="number"
              placeholder="Enter budget amount"
              className={inputClass}
            />
            {errors.budget && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.budget.message}
              </p>
            )}
          </div>

          <div>
            <label className={labelClass}>Relevant Links</label>
            <input 
              {...register("relevantLinks")} 
              placeholder="Enter links separated by commas"
              className={inputClass}
            />
            <p className="text-xs text-gray-500 mt-1.5">Separate multiple links with commas</p>
            {errors.relevantLinks && (
              <p className={errorClass}>
                <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
                {errors.relevantLinks.message}
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 bg-gray-50 border-t px-6 py-4 flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
          <button 
            type="button" 
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2.5 border border-gray-300 rounded-lg font-medium text-gray-700 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Updating...
              </>
            ) : (
              "Update Enquiry"
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EnquiryEditModal;