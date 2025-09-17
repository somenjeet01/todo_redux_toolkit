import React from 'react'

function Footer() {
  return (
    <footer className="mt-16 text-center">
      <div className="bg-gray-800/50 backdrop-blur-lg rounded-xl shadow-2xl py-6 px-4 max-w-4xl mx-auto">
        <p className="text-gray-400 mb-2">
          Built with React + Redux Toolkit + Tailwind CSS
        </p>
        <div className="flex items-center justify-center gap-2 text-gray-300">
          <span>Made with</span>
          <span className="text-red-500">❤</span>
          <span>by</span>
          <a
            href="https://github.com/somenjeet01"
            target="_blank"
            rel="noopener noreferrer"
            className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 font-semibold hover:from-blue-500 hover:to-purple-600 transition-all duration-300"
          >
            Somen Jeet
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer
