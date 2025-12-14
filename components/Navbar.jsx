import Link from "next/link";

// This component serves as the routing component, as well as a navbar 
// It is used to navigate across all pages seemlessly
// The built in router also allows for the automatic URL display in accordance with the name of the file

const Navbar = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-900 text-white p-4 flex gap-4">
        <Link href="/" className="hover:scale-110">
          Home
        </Link>

         <Link href="/about" className="hover:scale-110">
          About
        </Link>

        <Link href="/profile" className="hover:scale-110">
          User Profile
        </Link>

        <Link href="/counter" className="hover:scale-110">
          Counter
        </Link>

        <Link href="/todos" className="hover:scale-110">
          To Do List
        </Link>

        <Link href="/swapi" className="hover:scale-110">
          SWAPI
        </Link>

      </nav>

      <main className="p-8">{children}</main>
      
    </div>
  );
};

export default Navbar;
