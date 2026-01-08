const Footer = () => {
  return (
    <footer className="border-t mt-10">
      <div className="max-w-6xl mx-auto p-4 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} Portfolio App
      </div>
    </footer>
  );
};

export default Footer;
