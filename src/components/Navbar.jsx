import Link from 'next/link';

function Navbar() {
  return (
    <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <img src="img/amatip.jpg" alt="Logo" className="h-8 w-8" />
        <span className="text-lg font-bold text-pink-600">VAB</span>
      </div>
      <div className="hidden md:flex space-x-6 text-sm font-medium text-gray-600">
        <Link href="/login" className="hover:text-pink-500">
          Login
        </Link>
        <Link href="/register" className="hover:text-pink-500">
          Register
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;