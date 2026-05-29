import "./Footer.css";

import {
 FaFacebook,
 FaInstagram,
 FaTwitter
} from "react-icons/fa";

function Footer() {

  return (

    <footer className="footer">

      <h2>
        FakeStore © 2026
      </h2>

      <div className="socials">

        <FaFacebook />
        <FaInstagram />
        <FaTwitter />

      </div>

    </footer>
  );
}

export default Footer;