// Test data for the Restful Booker demo API (https://restful-booker.herokuapp.com)
export const adminCredentials = { username: 'admin', password: 'password123' };

export function newBooking(overrides = {}) {
  return {
    firstname: 'Maria',
    lastname: 'Santos',
    totalprice: 4500,
    depositpaid: true,
    bookingdates: { checkin: '2027-01-10', checkout: '2027-01-14' },
    additionalneeds: 'Breakfast',
    ...overrides,
  };
}
