import { useEffect } from "react";

function Logout() {

  useEffect(() => {

    localStorage.removeItem(
      "isLoggedIn"
    );

    localStorage.removeItem(
      "role"
    );

    alert("Logged Out Successfully ✅");

    window.location.href = "/login";

  }, []);

  return null;
}

export default Logout;