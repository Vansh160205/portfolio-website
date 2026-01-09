interface Props {
  enquiry: any;
  onClose: () => void;
}

const EnquiryDetailsModal = ({ enquiry, onClose }: Props) => {
  if (!enquiry) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg max-h-[80vh] overflow-y-auto rounded-lg p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h3 className="text-xl font-bold mb-4">Enquiry Details</h3>

        <div className="space-y-2 text-sm">
          <p><strong>Client:</strong> {enquiry.clientName}</p>
          <p><strong>Project:</strong> {enquiry.projectName}</p>
          <p><strong>Phone:</strong> {enquiry.phoneNumber}</p>
          <p><strong>Budget:</strong> ₹{enquiry.budget}</p>

          <p className="mt-2">
            <strong>Description:</strong><br />
            {enquiry.description}
          </p>

          {enquiry.relevantLinks?.length > 0 && (
            <div>
              <strong>Relevant Links:</strong>
              <ul className="list-disc list-inside">
                {enquiry.relevantLinks.map((link: string, i: number) => (
                  <li key={i}>
                    <a
                      href={link}
                      target="_blank"
                      className="text-blue-600 underline"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EnquiryDetailsModal;
