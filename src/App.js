class EventSeatBookingSystem {
  constructor(totalSeats) {
    this.totalSeats = totalSeats;
    this.bookedSeats = {};
  }

  bookSeat(seatNo, customer) {
    if (
      seatNo < 1 ||
      seatNo > this.totalSeats
    ) {
      console.log("Invalid seat number");
      return;
    }

    if (this.bookedSeats[seatNo]) {
      console.log(
        `Seat ${seatNo} is already booked`
      );
      return;
    }

    this.bookedSeats[seatNo] = customer;

    console.log(
      `Seat ${seatNo} booked for ${customer}`
    );
  }

  cancelBooking(seatNo) {
    if (!this.bookedSeats[seatNo]) {
      console.log("Seat not booked");
      return;
    }

    delete this.bookedSeats[seatNo];

    console.log(
      `Booking cancelled for seat ${seatNo}`
    );
  }

  checkAvailability(seatNo) {
    if (this.bookedSeats[seatNo]) {
      console.log(
        `Booked by ${this.bookedSeats[seatNo]}`
      );
    } else {
      console.log("Seat available");
    }
  }

  showBookedSeats() {
    console.table(this.bookedSeats);
  }
}

const event = new EventSeatBookingSystem(20);

event.bookSeat(1, "Alice");
event.bookSeat(5, "Bob");
event.bookSeat(1, "David");

event.checkAvailability(5);

event.showBookedSeats();