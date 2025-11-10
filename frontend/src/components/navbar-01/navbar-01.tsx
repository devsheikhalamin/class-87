
import { Logo } from "./logo";
import { NavMenu } from "./nav-menu";
import { NavigationSheet } from "./navigation-sheet";
import { ModeToggle } from "../mode-toggle";
import { Search } from "../ui/Search";
import { Link } from "react-router";
import { useMeQuery } from "@/redux/modules/authApi/auth.api";

const NavbarPage = () => {


  const { data, isError } = useMeQuery(undefined);



  return (
    <div className=" bg-white fixed top-0 left-0 right-0 z-20 ">
      <nav className="h-16 bg-background border-b ">
        <div className="h-full flex items-center justify-between max-w-(--breakpoint-xl) mx-auto px-4 sm:px-6 lg:px-8">
          <Logo />

          {/* Desktop Menu */}
          <NavMenu className="hidden md:block" />

          <div className="flex items-center gap-3">
            {data && !isError ?
              <Link to="/me" className="hidden sm:inline-flex py-1 px-2.5 border border-gray-200 rounded-full">
                DashBoard
              </Link>
              :
              <Link to="/login" className="hidden sm:inline-flex py-1 px-2.5 border border-gray-200 rounded-full">
                Login
              </Link>
            }
            <Search />
            <ModeToggle />

            {/* Mobile Menu */}
            <div className="md:hidden">
              <NavigationSheet />
            </div>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default NavbarPage;
