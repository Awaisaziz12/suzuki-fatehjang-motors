import { CarBookingForm } from "@/app/[locale]/common/booking-form-new-cars";
import Constants from "@/data/Constants";
import { Link } from "@/navigation";
import React from "react";

const carryConfig = {
  prices: {
    standard: "Rs 2,299,000/-",
    ac: "Rs 2,399,000/-",
  },

  specifications: [
    ["Engine", "660cc R-Series VVT", "660cc R-Series VVT"],
    ["Transmission", "5-Speed Manual", "5-Speed Manual"],
    ["Loading Capacity", "600 kg", "600 kg"],
    ["Cargo Deck", "3-Side Open", "3-Side Open"],
    ["Cargo Bed Length", "1,940 mm", "1,940 mm"],
    ["Cargo Bed Width", "1,410 mm", "1,410 mm"],
    ["Fuel Tank Capacity", "34 Liters", "34 Liters"],
    ["Turning Radius", "3.6 Meters", "3.6 Meters"],
    ["Air Conditioning", "Not Available", "Available"],
    ["Headlamp Leveling", "Manual", "Manual"],
  ],
};

export default function Carry() {
  return (
    <section className="py-5">
      <div className="container">

        {/* Header */}
        <div className="text-center mb-4">
  <h1 className="display-3 fw-bold lh-sm text-dark mb-4 py-2">
    Suzuki Carry 660cc
  </h1>

  <div
    style={{ display: "flex", gap: "1rem", marginTop: "1rem" }}
    className="flex flex-col items-center justify-center"
  >
    <Link
      href={"tel:" + Constants.PHONE}
      className="btn border btn-green btn-with-icon rounded-pill"
    >
      <i className="bi bi-telephone-fill"></i>
      Contact Us
    </Link>

    <CarBookingForm />
  </div>
</div>

        {/* Specifications Table */}
        <div className="table-responsive">
          <table className="table table-bordered table-hover text-center align-middle bg-white">
            <thead className="table-dark">
              <tr>
                <th>Specifications</th>
                <th>Standard (Without AC)</th>
                <th>AC Variant</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="fw-bold">Price</td>
                <td>{carryConfig.prices.standard}</td>
                <td>{carryConfig.prices.ac}</td>
              </tr>

              {carryConfig.specifications.map((spec, index) => (
                <tr key={index}>
                  <td className="fw-semibold">{spec[0]}</td>
                  <td>{spec[1]}</td>
                  <td>{spec[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}