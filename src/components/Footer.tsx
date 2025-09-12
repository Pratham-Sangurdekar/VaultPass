const Footer = () => {
  return (
    <footer className="bg-blue-600 text-white py-10 mt-12">
      <div className="container mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">Learn While You Protect</h2>
        <p className="mb-6">
          SecureVault isn’t just a password manager – it’s your cybersecurity education platform.
          Learn best practices, earn security badges, and compete with friends while keeping your accounts safe.
        </p>
        <div className="flex justify-center gap-4 mb-6">
          <button className="bg-white text-blue-600 font-semibold px-5 py-2 rounded-lg shadow hover:bg-gray-100">
            Start Learning Security
          </button>
          <button className="bg-gray-100 text-blue-600 font-semibold px-5 py-2 rounded-lg shadow hover:bg-white">
            View Security Tips
          </button>
        </div>
        <div className="border-t border-blue-400 pt-4 text-sm text-blue-200">
          © 2024 SecureVault. Built for students, by security experts.
        </div>
      </div>
    </footer>
  );
};

export default Footer;