import { test, expect } from '@playwright/test';
import { adminCredentials, newBooking } from '../../test-data/booking.js';

// Full CRUD flow on one booking, run in order because each step depends on the previous one.
test.describe.serial('Booking API - CRUD lifecycle', () => {
  let token;
  let bookingId;
  const booking = newBooking();

  test('TC-API-01 health check responds', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });

  test('TC-API-02 auth returns a token for valid credentials @smoke', async ({ request }) => {
    const res = await request.post('/auth', { data: adminCredentials });

    expect(res.ok()).toBeTruthy();
    const body = await res.json();
    expect(body.token).toEqual(expect.any(String));
    token = body.token;
  });

  test('TC-API-03 create a booking @smoke', async ({ request }) => {
    const res = await request.post('/booking', { data: booking });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toEqual(expect.any(Number));
    expect(body.booking).toEqual(booking);
    bookingId = body.bookingid;
  });

  test('TC-API-04 read the booking back', async ({ request }) => {
    const res = await request.get(`/booking/${bookingId}`);

    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(booking);
  });

  test('TC-API-05 full update with PUT', async ({ request }) => {
    const updated = newBooking({ totalprice: 5200, additionalneeds: 'Late checkout' });
    const res = await request.put(`/booking/${bookingId}`, {
      data: updated,
      headers: { Cookie: `token=${token}` },
    });

    expect(res.status()).toBe(200);
    expect(await res.json()).toEqual(updated);
  });

  test('TC-API-06 partial update with PATCH', async ({ request }) => {
    const res = await request.patch(`/booking/${bookingId}`, {
      data: { firstname: 'Ana' },
      headers: { Cookie: `token=${token}` },
    });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.firstname).toBe('Ana');
    expect(body.lastname).toBe(booking.lastname);
  });

  test('TC-API-07 delete the booking', async ({ request }) => {
    const res = await request.delete(`/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });
    expect(res.status()).toBe(201);

    const after = await request.get(`/booking/${bookingId}`);
    expect(after.status()).toBe(404);
  });
});

test.describe('Booking API - negative cases', () => {
  test('TC-API-08 auth with wrong password gives no token', async ({ request }) => {
    const res = await request.post('/auth', { data: { username: 'admin', password: 'wrong' } });

    const body = await res.json();
    expect(body.token).toBeUndefined();
    expect(body.reason).toBe('Bad credentials');
  });

  test('TC-API-09 update without a token is forbidden', async ({ request }) => {
    const created = await (await request.post('/booking', { data: newBooking() })).json();

    const res = await request.put(`/booking/${created.bookingid}`, { data: newBooking({ firstname: 'Hacker' }) });
    expect(res.status()).toBe(403);
  });

  test('TC-API-10 unknown booking id returns 404', async ({ request }) => {
    const res = await request.get('/booking/999999999');
    expect(res.status()).toBe(404);
  });

  test('TC-API-11 filter bookings by name returns matching ids', async ({ request }) => {
    const data = newBooking({ firstname: 'Filtertest', lastname: `Run${Date.now()}` });
    const created = await (await request.post('/booking', { data })).json();

    const res = await request.get('/booking', { params: { firstname: data.firstname, lastname: data.lastname } });
    expect(res.status()).toBe(200);
    const ids = (await res.json()).map((b) => b.bookingid);
    expect(ids).toContain(created.bookingid);
  });
});
