import "./Navbar.css";
import {
  Home,
  User,
  Mail,
  Sparkles,
  Github,
  BriefcaseBusiness
} from "lucide-react";

import { NavLink, Link } from "react-router-dom";
import { motion } from "framer-motion";

const links = [
  {
    name: "Home",
    path: "/",
    icon: Home
  },
 {
    name: "About",
    path: "/about",
    icon: User
  },
  {
    name: "Projects",
    path: "/projects",
    icon: BriefcaseBusiness
  },

  {
    name: "Contact",
    path: "/contact",
    icon: Mail
  }
];

export default function Navbar() {

  return (
    <>
      <header className="top-navbar">

        <Link to="/" className="logo">
          Hasna.
        </Link>

        <a
          href="https://github.com/Noorly2118"
          className="github-btn"
        >
          <Github size={20}/>
        </a>

      </header>

      <nav className="floating-dock">

        {links.map(({name,path,icon:Icon})=>(

          <NavLink
            key={path}
            to={path}
            className="dock-link"
          >

            {({isActive})=>(

              <>

                {isActive && (

                  <motion.div

                    layoutId="active-pill"

                    className="active-pill"

                    transition={{
                      type:"spring",
                      stiffness:450,
                      damping:35
                    }}

                  />

                )}

                <Icon size={19}/>

                <span>

                  {name}

                </span>

              </>

            )}

          </NavLink>

        ))}

      </nav>
    </>
  );

}