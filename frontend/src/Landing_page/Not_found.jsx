import React from "react";
import { Link } from "react-router-dom";

function Not_found() {
  return (
    <div className="container mt-5 mb-5">
      <div className="row text-center">
        <div>
          <h1 className="mt-5">404</h1>

          <p>
            We couldn't find the page you were looking for.
          </p>

          <Link to="/">
            Visit Zerodha's home page
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Not_found;