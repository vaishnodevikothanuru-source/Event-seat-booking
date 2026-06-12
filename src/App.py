class EventSeatBookingSystem:
    def __init__(self, total_seats):
        self.total_seats = total_seats
        self.booked_seats = {}

    def book_seat(self, seat_no, customer):
        if seat_no < 1 or seat_no > self.total_seats:
            print("Invalid seat number")
            return

        if seat_no in self.booked_seats:
            print(f"Seat {seat_no} is already booked")
            return

        self.booked_seats[seat_no] = customer
        print(f"Seat {seat_no} booked for {customer}")

    def cancel_booking(self, seat_no):
        if seat_no not in self.booked_seats:
            print("Seat is not booked")
            return

        del self.booked_seats[seat_no]
        print(f"Booking cancelled for seat {seat_no}")

    def check_availability(self, seat_no):
        if seat_no in self.booked_seats:
            print(
                f"Seat {seat_no} booked by {self.booked_seats[seat_no]}"
            )
        else:
            print(f"Seat {seat_no} is available")

    def show_booked_seats(self):
        print("\nBooked Seats")
        for seat, customer in self.booked_seats.items():
            print(f"Seat {seat} → {customer}")


event = EventSeatBookingSystem(20)

event.book_seat(1, "Alice")
event.book_seat(5, "Bob")
event.book_seat(1, "David")

event.check_availability(5)

event.show_booked_seats()

event.cancel_booking(5)

event.show_booked_seats()