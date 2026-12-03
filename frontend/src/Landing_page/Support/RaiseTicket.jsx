import React from "react";

function RaiseTicket() {
  return (
    <div className="container">
      <div className="row">

        {/* LEFT SIDE */}
        <div className="col-9">

          {/* Account Opening */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-plus-circle"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Account Opening</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

          {/* Your Zerodha Account */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-user-circle"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Your Zerodha Account</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

          {/* Kite */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-line-chart"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Kite</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

          {/* Funds */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-inr"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Funds</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

          {/* Console */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-at"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Console</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

          {/* Coin */}
          <div
            className="row align-items-center mb-2"
            style={{
              backgroundColor: "#fff",
              border: "1px solid #eee",
              padding: "20px",
            }}
          >
            <div className="col-1">
              <i
                className="fa fa-clock-o"
                style={{ fontSize: "20px", color: "#387ed1" }}
              ></i>
            </div>

            <div className="col-10">
              <h5 className="mb-0">Coin</h5>
            </div>

            <div className="col-1 text-end">
              <i className="fa fa-chevron-down"></i>
            </div>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="col-3">

          {/* Updates */}
          <div
            className="mb-4"
            style={{
              backgroundColor: "#fff8e6",
              borderLeft: "5px solid #ff8a65",
              padding: "20px",
            }}
          >
            <ul className="mb-0">

              <li className="mb-3">
                <a href="#" style={{ color: "#387ed1" }}>
                  Rights Entitlements listing in September 2026
                </a>
              </li>

              <li>
                <a href="#" style={{ color: "#387ed1" }}>
                  Surveillance measure on scrips - September 2026
                </a>
              </li>

            </ul>
          </div>

          {/* Quick Links */}
          <div
            style={{
              backgroundColor: "#fff",
              padding: "20px",
            }}
          >
            <h5 className="mb-4">Quick links</h5>

            <ol className="ps-3">

              <li className="mb-3">
                <a href="#" style={{ color: "#387ed1" }}>
                  Track account opening
                </a>
              </li>

              <li className="mb-3">
                <a href="#" style={{ color: "#387ed1" }}>
                  Track segment activation
                </a>
              </li>

              <li className="mb-3">
                <a href="#" style={{ color: "#387ed1" }}>
                  Intraday margins
                </a>
              </li>

              <li className="mb-3">
                <a href="#" style={{ color: "#387ed1" }}>
                  Kite user manual
                </a>
              </li>

              <li>
                <a href="#" style={{ color: "#387ed1" }}>
                  Learn how to create a ticket
                </a>
              </li>

            </ol>
          </div>

        </div>

      </div>
    </div>
  );
}

export default RaiseTicket;