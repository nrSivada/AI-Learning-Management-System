import { Search, Bell, ChevronDown } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white shadow-sm border-b px-6 py-4">

      <div className="flex items-center justify-between">


        <div className="hidden md:flex items-center bg-gray-100 rounded-xl px-4 py-2 w-[380px]">

          <Search size={18} className="text-gray-500" />

          <input
            type="text"
            placeholder="Search notes..."
            className="bg-transparent outline-none ml-3 w-full"
          />

        </div>


        <div className="flex items-center gap-6">


          <button className="relative">

            <Bell size={22} />

            <span className="absolute -top-2 -right-2 bg-red-500 h-4 w-4 rounded-full text-[10px] text-white flex items-center justify-center">
              3
            </span>

          </button>


          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3"
            >
              <img
                src="https://ui-avatars.com/api/?name=User"
                alt="avatar"
                className="w-10 h-10 rounded-full"
              />

              <div className="hidden md:block text-left">

                <h2 className="font-semibold">
                  Sivadaaaa
                </h2>

                <p className="text-xs text-gray-500">
                  Student
                </p>

              </div>

              <ChevronDown size={18} />

            </button>

            {open && (

              <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-xl border">

                <button className="block w-full text-left px-4 py-3 hover:bg-gray-100">
                  Profile
                </button>

                <button className="block w-full text-left px-4 py-3 hover:bg-gray-100">
                  Settings
                </button>

                <button className="block w-full text-left px-4 py-3 text-red-500 hover:bg-red-50">
                  Logout
                </button>

              </div>

            )}

          </div>

        </div>

      </div>

    </header>
  );
};

export default Navbar;
