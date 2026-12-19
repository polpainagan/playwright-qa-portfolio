# Test cases

Each case below is automated. The ID appears in the test title, so a failing test in the report points straight back to this list.

**Applications under test** (public practice sites):
- **UI:** [Swag Labs](https://www.saucedemo.com), a demo online shop
- **API:** [Restful Booker](https://restful-booker.herokuapp.com/apidoc/index.html), a demo hotel booking REST API

Priority: **P1** = smoke / release blocker, **P2** = core behaviour, **P3** = edge case.

## Login (`tests/ui/login.spec.js`)

| ID | Scenario | Expected result | Type | Priority |
|---|---|---|---|---|
| TC-LOGIN-01 | Log in with a valid user | Products page opens | Positive | P1 |
| TC-LOGIN-02 | Log in with a locked-out user | "Sorry, this user has been locked out." and no access | Negative | P2 |
| TC-LOGIN-03 | Log in with wrong username and password | "Username and password do not match" error | Negative | P2 |
| TC-LOGIN-04 | Submit with empty username | "Username is required" error | Validation | P2 |
| TC-LOGIN-05 | Submit with empty password | "Password is required" error | Validation | P2 |
| TC-LOGIN-06 | Open the products page without logging in | Redirected to login with an access error | Security | P1 |
| TC-LOGIN-07 | Log out, then press Back | Login page shown; protected page stays blocked | Security | P2 |

## Product catalog and cart (`tests/ui/inventory.spec.js`)

| ID | Scenario | Expected result | Type | Priority |
|---|---|---|---|---|
| TC-INV-01 | Open the catalog | 6 products, each with a price above 0 | Positive | P1 |
| TC-INV-02 | Sort by price, low to high | Prices in ascending order | Functional | P2 |
| TC-INV-03 | Sort by price, high to low | Prices in descending order | Functional | P2 |
| TC-INV-04 | Sort by name, Z to A | Names in reverse alphabetical order | Functional | P3 |
| TC-INV-05 | Add 2 items, remove 1 | Cart badge shows 2, then 1 | Functional | P1 |
| TC-INV-06 | Add an item and reload the page | Item is still in the cart | Data persistence | P2 |

## Checkout (`tests/ui/checkout.spec.js`)

| ID | Scenario | Expected result | Type | Priority |
|---|---|---|---|---|
| TC-CHK-01 | Complete an order end to end | "Thank you for your order!" | End-to-end | P1 |
| TC-CHK-02 | Check the order summary | Subtotal = sum of item prices; total = subtotal + tax | Calculation | P1 |
| TC-CHK-03 | Continue without first name | "First Name is required" | Validation | P2 |
| TC-CHK-04 | Continue without last name | "Last Name is required" | Validation | P2 |
| TC-CHK-05 | Continue without postal code | "Postal Code is required" | Validation | P2 |

## Booking API (`tests/api/booking.spec.js`)

| ID | Scenario | Expected result | Type | Priority |
|---|---|---|---|---|
| TC-API-01 | `GET /ping` | 201, service is up | Health check | P1 |
| TC-API-02 | `POST /auth` with valid credentials | 200 with a token | Positive | P1 |
| TC-API-03 | `POST /booking` | 200, booking id, and the body echoes the input | Positive | P1 |
| TC-API-04 | `GET /booking/{id}` | Returns exactly the created booking | Positive | P1 |
| TC-API-05 | `PUT /booking/{id}` with token | 200, all fields replaced | Positive | P2 |
| TC-API-06 | `PATCH /booking/{id}` with token | Only `firstname` changes | Positive | P2 |
| TC-API-07 | `DELETE /booking/{id}`, then `GET` | 201, then 404 | Positive | P2 |
| TC-API-08 | `POST /auth` with a wrong password | No token, reason "Bad credentials" | Negative | P2 |
| TC-API-09 | `PUT /booking/{id}` without a token | 403 Forbidden | Security | P1 |
| TC-API-10 | `GET` an id that does not exist | 404 Not Found | Negative | P3 |
| TC-API-11 | `GET /booking?firstname=&lastname=` | The new booking id is in the results | Functional | P2 |
