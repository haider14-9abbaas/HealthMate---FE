// // src/components/Navbar.tsx
// import { useState } from 'react';
// import { Link, useLocation } from 'react-router-dom';
// import { motion } from 'framer-motion';
// import { FiMenu, FiX, FiUser, FiMoon, FiSun, FiSearch, FiBell } from 'react-icons/fi';
// import { useTheme } from '../hooks/useTheme';

// interface NavbarProps {
//   isAuth?: boolean;
// }

// const Navbar = ({ isAuth = false }: NavbarProps) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const location = useLocation();
//   const { theme, toggleTheme } = useTheme();

//   const navLinks = isAuth
//     ? [
//         { name: 'Dashboard', path: '/dashboard' },
//         { name: 'Timeline', path: '/timeline' },
//         { name: 'Profile', path: '/profile' },
//       ]
//     : [
//         { name: 'Home', path: '/' },
//         { name: 'Features', path: '/#features' },
//         { name: 'About', path: '/#about' },
//       ];

//   return (
//     <motion.nav
//       initial={{ y: -100 }}
//       animate={{ y: 0 }}
//       transition={{ duration: 0.5, ease: 'easeOut' }}
//       className="sticky top-0 z-50 border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-700"
//     >
//       <div className="container px-4 mx-auto sm:px-6 lg:px-8">
//         <div className="flex items-center justify-between h-16">
//           <Link to="/" className="flex items-center gap-4 space-x-3">
//             <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-emerald-500">
//               <span className="text-xl font-bold text-white">M</span>
//             </div>
//             <span className="text-xl font-bold text-slate-900 dark:text-white">MediAI</span>
//           </Link>

//           {/* Desktop Navigation */}
//           <div className="items-center hidden space-x-8 md:flex">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className={`font-medium transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400 ${
//                   location.pathname === link.path
//                     ? 'text-blue-600 dark:text-blue-400'
//                     : 'text-slate-600 dark:text-slate-300'
//                 }`}
//               >
//                 {link.name}
//               </Link>
//             ))}
//           </div>

//           {/* Right side actions */}
//           <div className="flex items-center space-x-4">
//             {isAuth ? (
//               <>
//                 <button className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
//                   <FiSearch className="text-slate-600 dark:text-slate-300" />
//                 </button>
//                 <button className="relative p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
//                   <FiBell className="text-slate-600 dark:text-slate-300" />
//                   <span className="absolute w-2 h-2 bg-red-500 rounded-full top-2 right-2"></span>
//                 </button>
//                 <button
//                   onClick={toggleTheme}
//                   className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   {theme === 'light' ? (
//                     <FiMoon className="text-slate-600 dark:text-slate-300" />
//                   ) : (
//                     <FiSun className="text-slate-600 dark:text-slate-300" />
//                   )}
//                 </button>
//                 <div className="items-center hidden space-x-3 cursor-pointer md:flex">
//                   <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-500">
//                     <FiUser className="text-sm text-white" />
//                   </div>
//                   <span className="text-sm font-medium text-slate-700 dark:text-slate-300">John Doe</span>
//                 </div>
//               </>
//             ) : (
//               <>
//                 <button
//                   onClick={toggleTheme}
//                   className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   {theme === 'light' ? (
//                     <FiMoon className="text-slate-600 dark:text-slate-300" />
//                   ) : (
//                     <FiSun className="text-slate-600 dark:text-slate-300" />
//                   )}
//                 </button>
//                 <Link
//                   to="/login"
//                   className="hidden px-5 py-2 font-medium transition-colors rounded-lg md:block text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="hidden px-6 py-2 font-medium text-white transition-opacity rounded-lg md:block bg-gradient-to-r from-blue-500 to-emerald-500 hover:opacity-90"
//                 >
//                   Get Started
//                 </Link>
//               </>
//             )}

//             {/* Mobile menu button */}
//             <button
//               className="p-2 rounded-lg md:hidden"
//               onClick={() => setIsOpen(!isOpen)}
//             >
//               {isOpen ? (
//                 <FiX className="text-xl text-slate-600 dark:text-slate-300" />
//               ) : (
//                 <FiMenu className="text-xl text-slate-600 dark:text-slate-300" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {isOpen && (
//         <motion.div
//           initial={{ opacity: 0, height: 0 }}
//           animate={{ opacity: 1, height: 'auto' }}
//           exit={{ opacity: 0, height: 0 }}
//           className="bg-white border-t md:hidden dark:bg-slate-900 border-slate-200 dark:border-slate-700"
//         >
//           <div className="container flex flex-col px-4 py-6 mx-auto space-y-6">
//             {navLinks.map((link) => (
//               <Link
//                 key={link.name}
//                 to={link.path}
//                 className={`font-medium text-lg transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400 ${
//                   location.pathname === link.path
//                     ? 'text-blue-600 dark:text-blue-400'
//                     : 'text-slate-600 dark:text-slate-300'
//                 }`}
//                 onClick={() => setIsOpen(false)}
//               >
//                 {link.name}
//               </Link>
//             ))}
//             {!isAuth && (
//               <>
//                 <Link
//                   to="/login"
//                   className="text-lg font-medium text-slate-600 dark:text-slate-300"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Login
//                 </Link>
//                 <Link
//                   to="/signup"
//                   className="text-lg font-medium text-blue-600 dark:text-blue-400"
//                   onClick={() => setIsOpen(false)}
//                 >
//                   Get Started
//                 </Link>
//               </>
//             )}
//           </div>
//         </motion.div>
//       )}
//     </motion.nav>
//   );
// };

// export default Navbar;
// src/components/Navbar.tsx
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiMenu, FiX, FiUser, FiMoon, FiSun, FiSearch, FiBell } from 'react-icons/fi';
import { useTheme } from '../hooks/useTheme';

interface NavbarProps {
  isAuth?: boolean;
}

const Navbar = ({ isAuth = false }: NavbarProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = isAuth
    ? [
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'Timeline', path: '/timeline' },
      ]
    : [
        { name: 'Home', path: '/' },
        { name: 'Features', path: '/#features' },
        { name: 'About', path: '/#about' },
      ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 border-b bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-slate-200 dark:border-slate-700"
    >
      <div className="container px-4 mx-auto sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 md:gap-4">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg md:w-12 md:h-12 bg-gradient-to-br from-blue-500 to-emerald-500">
              <span className="text-xl font-bold text-white md:text-2xl">M</span>
            </div>
            <span className="text-lg font-bold tracking-wide md:text-xl text-slate-900 dark:text-white">
              MediAI
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="items-center hidden space-x-10 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium p-4  text-base transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400 ${
                  location.pathname === link.path
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
                
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-3 sm:gap-4 md:gap-6">
            {isAuth ? (
              <>
                <button className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <FiSearch className="text-lg text-slate-600 dark:text-slate-300" />
                </button>
                <button className="relative p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800">
                  <FiBell className="text-lg text-slate-600 dark:text-slate-300" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <button
                  onClick={toggleTheme}
                  className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {theme === 'light' ? (
                    <FiMoon className="text-lg text-slate-600 dark:text-slate-300" />
                  ) : (
                    <FiSun className="text-lg text-slate-600 dark:text-slate-300" />
                  )}
                </button>
                <div className="items-center hidden gap-3 cursor-pointer md:flex">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full md:w-9 md:h-9 bg-gradient-to-br from-blue-500 to-emerald-500">
                    <FiUser className="text-sm text-white" />
                  </div>
                  <span className="text-sm font-medium md:text-base text-slate-700 dark:text-slate-300">
                    John Doe
                  </span>
                </div>
              </>
            ) : (
              <>
                <button
                  onClick={toggleTheme}
                  className="p-2 transition-colors rounded-full hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  {theme === 'light' ? (
                    <FiMoon className="text-lg text-slate-600 dark:text-slate-300" />
                  ) : (
                    <FiSun className="text-lg text-slate-600 dark:text-slate-300" />
                  )}
                </button>
                <Link
                  to="/login"
                  className="hidden px-5 py-2 font-medium transition-colors rounded-lg md:block text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="hidden p-4 px-6 py-2 font-medium text-white transition-opacity rounded-lg md:block bg-gradient-to-r from-blue-500 to-emerald-500 hover:opacity-90"
                >
                  Get Started
                </Link>
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              className="p-2 transition-colors rounded-lg md:hidden focus:outline-none hover:bg-slate-100 dark:hover:bg-slate-800"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? (
                <FiX className="text-2xl text-slate-600 dark:text-slate-300" />
              ) : (
                <FiMenu className="text-2xl text-slate-600 dark:text-slate-300" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-white border-t md:hidden dark:bg-slate-900 border-slate-200 dark:border-slate-700"
        >
          <div className="container flex flex-col px-6 py-6 mx-auto space-y-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`font-medium text-base sm:text-lg transition-colors duration-300 hover:text-blue-600 dark:hover:text-blue-400 ${
                  location.pathname === link.path
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            {!isAuth && (
              <>
                <Link
                  to="/login"
                  className="text-base font-medium text-slate-600 dark:text-slate-300 hover:text-blue-500 dark:hover:text-blue-400"
                  onClick={() => setIsOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="py-2 text-base font-medium text-center text-white transition-opacity rounded-lg bg-gradient-to-r from-blue-500 to-emerald-500 hover:opacity-90"
                  onClick={() => setIsOpen(false)}
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
