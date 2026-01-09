import EnquiryTable from "../components/EnquiryTable";

const Enquiries = () => {
  return (
    <section className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Enquiry Dashboard
          </h1>
          <p className="text-gray-600 mt-1">
            Manage and track all client enquiries
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-sm text-gray-500 bg-white px-4 py-2 rounded-lg border border-gray-200">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            Live Updates
          </div>
        </div>
      </div>

      {/* Table with Search & Pagination */}
      <EnquiryTable />
    </section>
  );
};

export default Enquiries;