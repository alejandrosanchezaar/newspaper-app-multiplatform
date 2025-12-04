import { Navbar, NavbarBrand } from "flowbite-react";
import { Link } from "react-router-dom";
import logo from "../assets/newspaper-logo-full.svg";

interface LayoutProps {
  children: React.ReactNode;
}

// Layout component to mount the whole web with Navbar and Footer.
export default function Layout({ children }: LayoutProps) {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar fluid rounded className="shadow-md">
        <NavbarBrand as={Link}>
          <img src={logo} className="mr-3 h-6 sm:h-9" alt="Newspaper Logo" />
          <span className="self-center whitespace-nowrap text-xl font-semibold">
            Newspaper
          </span>
        </NavbarBrand>
      </Navbar>

      {/* Main content */}
      <main className="container mx-auto px-4 py-4 grow">{children}</main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-6">
        <div className="container mx-auto px-4 text-center">
          <p>
            © 2025 Newspaper App. Developed by Team 5 for Programming of UI
            course.
          </p>
        </div>
      </footer>
    </div>
  );
}
