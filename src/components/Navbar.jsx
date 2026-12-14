
import { FileText, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <FileText className="text-white" size={22} />
          </div>

          <h1 className="text-xl font-bold text-gray-900">
            Resume<span className="text-indigo-600">AI</span>
          </h1>
        </div>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8 text-gray-600">
          <a href="#home" className="hover:text-indigo-600">Home</a>
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#how-it-works" className="hover:text-indigo-600">How It Works</a>
        </div>

        {/* Button */}
        <a
          href="#upload"
          className="hidden md:block bg-indigo-600 text-white px-5 py-2.5 rounded-lg hover:bg-indigo-700"
        >
          Analyze Resume
        </a>

        <Menu className="md:hidden text-gray-700" />

      </div>
    </nav>
  );
}

export default Navbar;
