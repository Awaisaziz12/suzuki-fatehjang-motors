
"use client";

import React, { useState } from "react";
import { Modal, Button, Form, Alert } from "react-bootstrap";
import Image from "next/image";
import logo from "../../[locale]/public/Asset 1.svg";

export function CarBookingForm() {
  const [show, setShow] = useState(false);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [variant, setVariant] = useState("");

  const [form, setForm] = useState({
    yourName: "",
    phone: "",
    email: "",
    carModel: "",
    carColor: "",
    bookingDate: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleClose = () => {
    setShow(false);
    setStatus("");
  };

  const getColorsForModel = () => {
    if (form.carModel === "suzuki-Fronx" && variant === "monotone") {
      return [
        "Silky Silver",
        "Ice Greyish Blue",
        "Mineral Grey",
        "Jungle Green",
        "Solid White",
        "Super Black",
      ];
    }

    if (form.carModel === "suzuki-Fronx" && variant === "two-tone") {
      return [
        "Silky Silver + Black Roof",
        "Ice Greyish Blue + Black Roof",
        "Solid White + Black Roof",
      ];
    }

    if (
      form.carModel === "suzuki-Alto" ||
      form.carModel === "suzuki-Cultus"
    ) {
      return ["White", "Black", "Silver", "Mineral Grey"];
    }

    if (form.carModel === "suzuki-Carry") {
      return ["White", "Silver"];
    }

    return ["White", "Black", "Silver"];
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus("Submitting...");

    const formData = new URLSearchParams({
      name: form.yourName,
      phone: form.phone,
      email: form.email,
      carModel: form.carModel,
      variant: variant,
      carColor: form.carColor,
      bookingDate: form.bookingDate,
      message: form.message,
    });

    try {
      const response = await fetch(
        "https://script.google.com/macros/s/AKfycbwyl_BTdm7BH1cFf8b4FdP910UQPNXdAw-bQKdb_FFWeY3nHp4lmVcs5Fn6Rh9hDNuETg/exec",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded",
          },
          body: formData.toString(),
        }
      );

      const result = await response.json();

      if (result.result === "success") {
        setStatus("Booking submitted successfully!");

        setTimeout(() => {
          setForm({
            yourName: "",
            phone: "",
            email: "",
            carModel: "",
            carColor: "",
            bookingDate: "",
            message: "",
          });
          setVariant("");
          setStatus("");
          setShow(false);
        }, 1200);
      } else {
        setStatus("Failed to submit booking. Please try again.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Button
        onClick={() => setShow(true)}
        className="booking-btn"
      >
        Booking Form
      </Button>

      <Modal
        show={show}
        onHide={handleClose}
        centered
        backdrop="static"
        dialogClassName="finance-modal"
      >
        <Modal.Body className="p-4 position-relative">

          <button
            type="button"
            onClick={handleClose}
            className="booking-close"
            aria-label="Close"
          >
            ✕
          </button>

          <div className="d-flex align-items-center gap-2 mb-4">
            <Image src={logo} alt="Suzuki Logo" width={45} height={45} />
            <div>
              <h5 className="mb-0 fw-bold">Vehicle Booking Form</h5>
              <small className="text-muted">
                Fill in your booking details
              </small>
            </div>
          </div>

          <Form onSubmit={handleSubmit}>
            <div className="row g-3">

              <div className="col-12">
                <Form.Control
                  name="yourName"
                  placeholder="Full Name"
                  value={form.yourName}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <Form.Control
                  name="phone"
                  type="tel"
                  placeholder="Phone Number"
                  value={form.phone}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6">
                <Form.Control
                  name="email"
                  type="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <Form.Select
                  name="carModel"
                  value={form.carModel}
                  onChange={(e) => {
                    handleChange(e);
                    setVariant("");
                    setForm((prev) => ({
                      ...prev,
                      carModel: e.target.value,
                      carColor: "",
                    }));
                  }}
                  required
                >
                  <option value="">Select Vehicle Model</option>
                  <option value="suzuki-Fronx">Fronx</option>
                  <option value="suzuki-Swift">Swift</option>
                  <option value="suzuki-Cultus">Cultus</option>
                  <option value="suzuki-Alto">Alto</option>
                  <option value="suzuki-Every">Every</option>
                  <option value="suzuki-Carry">Carry</option>
                </Form.Select>
              </div>

              {form.carModel === "suzuki-Fronx" && (
                <div className="col-12">
                  <Form.Select
                    value={variant}
                    onChange={(e) => {
                      setVariant(e.target.value);
                      setForm((prev) => ({ ...prev, carColor: "" }));
                    }}
                    required
                  >
                    <option value="">Select Variant</option>
                    <option value="monotone">Monotone</option>
                    <option value="two-tone">Two Tone</option>
                  </Form.Select>
                </div>
              )}

              <div className="col-md-6">
                <Form.Select
                  name="carColor"
                  value={form.carColor}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select Color</option>
                  {getColorsForModel().map((color) => (
                    <option key={color} value={color}>
                      {color}
                    </option>
                  ))}
                </Form.Select>
              </div>

              <div className="col-md-6">
                <Form.Control
                  type="date"
                  name="bookingDate"
                  value={form.bookingDate}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <Form.Control
                  as="textarea"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Message (optional)"
                />
              </div>

              <div className="col-12">
                <Form.Check
                  label="I agree to the terms and conditions"
                  required
                />
              </div>

              {status && (
                <div className="col-12">
                  <Alert
                    variant={
                      status.includes("successfully")
                        ? "success"
                        : status === "Submitting..."
                        ? "info"
                        : "danger"
                    }
                    className="mb-0"
                  >
                    {status}
                  </Alert>
                </div>
              )}

              <div className="col-12">
                <Button
                  type="submit"
                  className="w-100 booking-submit"
                  disabled={loading}
                >
                  {loading ? "Submitting..." : "Submit Booking"}
                </Button>
              </div>

            </div>
          </Form>
        </Modal.Body>
      </Modal>

      <style jsx global>{`
        .finance-modal {
          max-width: 480px;
          width: calc(100% - 24px);
          margin: auto;
        }

        .finance-modal .modal-content {
          border: none;
          border-radius: 14px;
          overflow: visible;
        }

        .booking-close {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 100000;
          width: 32px;
          height: 32px;
          border: none;
          border-radius: 50%;
          background: #f1f1f1;
          color: #333;
          font-size: 17px;
          cursor: pointer;
        }

        .booking-submit {
          background: #d71920;
          border: none;
          padding: 11px;
          font-weight: 600;
          border-radius: 7px;
        }

        .booking-submit:hover {
          background: #b51219;
        }

        .finance-modal .form-control,
        .finance-modal .form-select {
          min-height: 44px;
          font-size: 14px;
        }

        @media (max-width: 480px) {
          .finance-modal .modal-body {
            padding: 20px !important;
          }
        }
      `}</style>
    </>
  );
}
