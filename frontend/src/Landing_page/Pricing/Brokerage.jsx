import React from "react";

function Brokerage() {
  return (
    <div className="container ">

      {/* Heading */}
      <div className="row mb-3 text-muted" >

        <h1 className="fs-2">Charges explained</h1>
      </div>

      {/* Charges */}
      <div className="row text-start text-muted p-5 mb-5">

        {/* Left Column */}
        <div className="col-6 pe-5">

          <h3 className="fs-4 text-dark">
            Securities/Commodities transaction tax
          </h3>

          <p>
            Tax charged by the government when transacting on the exchanges.
            It is charged on both buy and sell sides for equity delivery and
            generally on the selling side for intraday and F&O transactions.
          </p>

          <p>
            STT/CTT can sometimes be higher than the brokerage charged, so
            it is important to keep track of these charges.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            Transaction/Turnover Charges
          </h3>

          <p>
            These charges are collected by exchanges such as NSE, BSE and MCX
            based on the value of your transactions.
          </p>

          <p>
            Transaction charges may vary depending on the exchange and the
            category of securities being traded.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            Call & Trade
          </h3>

          <p>
            An additional charge of ₹50 per executed order applies when an
            order is placed through a Zerodha dealer, including auto
            square-off orders.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            Stamp Charges
          </h3>

          <p>
            Stamp charges are collected by the government according to the
            Indian Stamp Act for transactions carried out through stock
            exchanges and depositories.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            NRI Brokerage Charges
          </h3>

          <ul>
            <li>
              Non-PIS: 0.5% or ₹50 per executed order for equity and F&O,
              whichever is lower.
            </li>

            <li>
              PIS: 0.5% or ₹200 per executed order for equity, whichever is
              lower.
            </li>

            <li>
              ₹500 + GST yearly account maintenance charges.
            </li>
          </ul>

        </div>

        {/* Right Column */}
        <div className="col-6 ps-5">

          <h3 className="fs-4 text-dark">
            GST
          </h3>

          <p>
            Goods and Services Tax is charged at 18% on brokerage, SEBI
            charges and transaction charges.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            SEBI Charges
          </h3>

          <p>
            SEBI charges are collected by the Securities and Exchange Board
            of India for regulating the securities market. The standard
            charge is ₹10 per crore plus GST.
          </p>

          <h3 className="fs-4 text-dark mt-5">
            DP (Depository Participant) Charges
          </h3>

          <p>
            ₹15.34 per scrip is charged when stocks are sold, irrespective
            of the quantity sold.
          </p>

          <p>
            The charge includes CDSL fees, Zerodha's DP fee and applicable
            GST.
          </p>

          <p>
            Certain eligible transactions may receive a discount on the
            CDSL component of the DP charge.
          </p>

        </div>

      </div>
      
      <div className="row p-5 mt-5 mb-5 text-muted ">
        <h1 className="fs-2 ">
          Disclaimer
        </h1>
        <p>
          For Delivery based trades, a minimum of ₹0.01 will be charged per contract note. Clients who opt to receive physical contract notes will be charged ₹20 per contract note plus courier charges. Brokerage will not exceed the rates specified by SEBI and the exchanges. All statutory and regulatory charges will be levied at actuals. Brokerage is also charged on expired, exercised, and assigned options contracts. Free investments are available only for our retail individual clients. Companies, Partnerships, Trusts, and HUFs need to pay 0.1% or ₹20 (whichever is less) as delivery brokerage. A brokerage of 0.25% of the contract value will be charged for contracts where physical delivery happens. For netted off positions in physically settled contracts, a brokerage of 0.1% will be charged.
        </p>
      </div>
    </div>
  );
}

export default Brokerage;