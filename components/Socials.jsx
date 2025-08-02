import Link from "next/link";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const socials = [
  { icon: <FaGithub />, path: "https://github.com/khalidalan" },
  { icon: <FaLinkedin />, path: "https://www.linkedin.com/in/khalid-qotb//" },
  { icon: <FaInstagram />, path: "https://www.instagram.com/khalidalan44/" },
];
function Socials({ containerStyles, iconStyles }) {
  return (
    <div className={containerStyles}>
      {socials.map((item, index) => {
        return (
          <Link key={index} href={item.path}  target="_blank" className={iconStyles}>
            {item.icon}
          </Link>
        );
      })}
    </div>
  );
}

export default Socials;
