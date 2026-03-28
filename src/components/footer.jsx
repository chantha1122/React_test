import React from 'react'

export function Footer() {
  return (
    <footer className="footer bg-blue-900 text-white p-4 text-center flex justify-between">
      <p>© 2026 My Website</p>
      <div>
        <a href="/privacy">Privacy Policy</a> | 
        <a href="/terms">Terms of Service</a>
      </div>
      <div className="social">
        <a href="https://facebook.com">Facebook</a>
        <a href="https://twitter.com">Twitter</a>
        <a href="https://youtube.com">YouTube</a>
      </div>
    </footer>
  );
}


