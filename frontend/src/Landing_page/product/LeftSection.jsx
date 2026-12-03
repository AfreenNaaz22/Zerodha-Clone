import React from "react";

function LeftSection({
  imageURL,
  productName,
  productDescription,
  tryDemo,
  learnMore,
  googlePlay,
  appStore,
}) {
  return (
    <div className="container">
      <div className="row">

        <div className="col-6 p-5">
          
          <img
            src={imageURL}
            alt={productName}
            className="img-fluid"
            
          />
        </div>

      
        <div className="col-6 p-5">
          <h1>{productName}</h1>

          <p >{productDescription}</p>
          <div className="mt-3 ">
          <a href={tryDemo}  style={{textDecoration : "none"}} className="me-4">Try Demo
             <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          {" "}
          <a href={learnMore } style={{textDecoration : "none"}}>Learn More
             <i class="fa fa-long-arrow-right" aria-hidden="true"></i>
          </a>
          </div>
          <div className="mt-4">
            <a href={googlePlay} className="me-4">
              <img
                src="/media/images/googlePlayBadge.svg"
                alt="Google Play"
              />
            </a>

            <a href={appStore}>
              <img
                src="/media/images/appstoreBadge.svg"
                alt="App Store"
              />
            </a>
          </div>

        </div>

      </div>
    </div>
  );
}

export default LeftSection;