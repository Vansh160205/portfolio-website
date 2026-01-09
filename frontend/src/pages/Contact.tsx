import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { enquiryFormSchema, type EnquiryFormValues } from "../lib/validators/enquiry";
import { api } from "../lib/api";
import toast from "react-hot-toast";

const Contact = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<EnquiryFormValues>({
    resolver: zodResolver(enquiryFormSchema),
    defaultValues: {
      clientName: "",
      projectName: "",
      phoneNumber: "",
      description: "",
      budget: 0,
      relevantLinks: ""
    }
  });

  const onSubmit = async (data: EnquiryFormValues) => {
    try {
      const payload = {
        ...data,
        relevantLinks: data.relevantLinks
          ? data.relevantLinks.split(",").map(link => link.trim())
          : []
      };
      await api.post("/enquiries", payload);
      toast.success("Enquiry submitted successfully");
      reset();
    } catch (error) {
      toast.error("Failed to submit enquiry");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="max-w-xl mx-auto space-y-4"
    >
      <h2 className="text-2xl font-bold">Project Enquiry</h2>
      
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
          placeholder="Project Description"
          className="w-full px-3 py-2 border rounded min-h-[100px]"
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

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed w-full"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
};

export default Contact;