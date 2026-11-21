import React from "react";

export default function Header() {
  return (
    <nav className="flex justify-between items-center p-5 ">
      <ul className="flex items-center gap-5">
        <li>News</li>
        <li>Video</li>
        <li>Magazine</li>
      </ul>

      <button>Login</button>
    </nav>
  );
}
