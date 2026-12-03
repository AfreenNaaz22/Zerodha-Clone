import React from "react";

function Hero() {
  return (
    
    <div className="container">
      <div className="row align-items-center  mb-5 border-bottom mb-5">

        <div className="col-9 mb-5">
          <h1 className="fs-2">Support Portal</h1>
        </div>

        <div className="col-3">
          <button
            className="p-2 btn btn-primary fs-5"
            style={{ width: "60%" }}
          >
            My tickets
          </button>
        </div>
         <div className="row ">

        <div className="col-12">

          <div className="position-relative">

            <i
              className="fa fa-search position-absolute"
              style={{
                left: "20px",
                top: "18px",
                fontSize: "18px",
              }}
            ></i>

            <input
              type="text"
              className="form-control p-3 ps-5"
              placeholder="Eg: How do I open my account, How do I activate F&O..."
            />

          </div>
          </div>
          </div>

      </div>
    </div>
  );
}

export default Hero;