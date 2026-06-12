import React, { useState } from "react";

export default function App() {
  const TOTAL_SEATS = 30;

  const [selectedSeat, setSelectedSeat] =
    useState("");

  const [customer, setCustomer] =
    useState("");

  const [bookings, setBookings] =
    useState({});

  const [message, setMessage] =
    useState("");

  const bookSeat = () => {
    if (!selectedSeat || !customer) {
      setMessage(
        "Enter seat number and customer name"
      );
      return;
    }

    if (bookings[selectedSeat]) {
      setMessage(
        `Seat ${selectedSeat} already booked`
      );
      return;
    }

    setBookings({
      ...bookings,
      [selectedSeat]: customer,
    });

    setMessage(
      `Seat ${selectedSeat} booked for ${customer}`
    );

    setSelectedSeat("");
    setCustomer("");
  };

  const cancelBooking = (seat) => {
    const updated = { ...bookings };

    delete updated[seat];

    setBookings(updated);

    setMessage(
      `Seat ${seat} booking cancelled`
    );
  };

  const availableSeats =
    TOTAL_SEATS -
    Object.keys(bookings).length;

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1200px",
        margin: "auto",
      }}
    >
      <h1>
        🎟 Event Seat Booking System
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "20px",
        }}
      >
        <div>
          <h3>Total Seats</h3>
          <h2>{TOTAL_SEATS}</h2>
        </div>

        <div>
          <h3>Booked</h3>
          <h2>
            {Object.keys(bookings).length}
          </h2>
        </div>

        <div>
          <h3>Available</h3>
          <h2>{availableSeats}</h2>
        </div>
      </div>

      <input
        type="number"
        placeholder="Seat Number"
        value={selectedSeat}
        onChange={(e) =>
          setSelectedSeat(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Customer Name"
        value={customer}
        onChange={(e) =>
          setCustomer(e.target.value)
        }
        style={{ marginLeft: "10px" }}
      />

      <button
        onClick={bookSeat}
        style={{ marginLeft: "10px" }}
      >
        Book Seat
      </button>

      <p>{message}</p>

      <h2>Seat Layout</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(6,1fr)",
          gap: "10px",
        }}
      >
        {Array.from(
          { length: TOTAL_SEATS },
          (_, i) => {
            const seat = i + 1;

            const booked =
              bookings[seat];

            return (
              <button
                key={seat}
                onClick={() =>
                  booked
                    ? cancelBooking(seat)
                    : setSelectedSeat(seat)
                }
                style={{
                  padding: "15px",
                  border: "none",
                  borderRadius: "8px",
                  color: "white",
                  backgroundColor: booked
                    ? "#dc3545"
                    : "#28a745",
                }}
              >
                {seat}
              </button>
            );
          }
        )}
      </div>

      <h2
        style={{
          marginTop: "30px",
        }}
      >
        Booked Seats
      </h2>

      <table
        border="1"
        width="100%"
        cellPadding="10"
      >
        <thead>
          <tr>
            <th>Seat</th>
            <th>Customer</th>
          </tr>
        </thead>

        <tbody>
          {Object.entries(bookings).map(
            ([seat, customer]) => (
              <tr key={seat}>
                <td>{seat}</td>
                <td>{customer}</td>
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}