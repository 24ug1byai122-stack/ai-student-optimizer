import React from 'react';

function Footer() {
  return (
    <footer className="bg-gray-800 text-white text-center py-4 mt-8">
      &copy; {new Date().getFullYear()} AI Student Optimizer. All rights reserved.
    </footer>
  );
}

export default Footer;
