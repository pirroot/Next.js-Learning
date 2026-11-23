import User from "lucide";

const li_class = "text-white font-bold text-2xl hover:text-gray-300";
export default function Header() {
  return (
    <nav className="flex justify-between items-center p-5 ">
      <ul className="flex items-center gap-5">
        <li>
          <a href={"/news"} className={li_class}>
            News
          </a>
        </li>
        <li>
          <a href={"/video"} className={li_class}>
            Video
          </a>
        </li>
        <li>
          <a href={"/Magazine"} className={li_class}>
            Magazine
          </a>
        </li>
        <li>
          <a href={"/contact"} className={li_class}>
            Contact
          </a>
        </li>
        <li>
          <a href={"/about"} className={li_class}>
            Contact
          </a>
        </li>
      </ul>
      <div>
        <a
          href={"/"}
          className="bg-blue-600 rounded-2xl px-5 py-2 hover:bg-blue-500 duration-300 flex gap-2 items-center"
        >
          Login
          {/* <User /> */}
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            className="lucide lucide-user preview-icon"
          >
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
        </a>
      </div>
    </nav>
  );
}
