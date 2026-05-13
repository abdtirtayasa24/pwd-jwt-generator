# Password & JWT Secret Generator

A privacy-friendly browser app for generating passwords, PINs, and JWT signing secrets without sending generated values to a server.

## Language

**Generated Secret**:
A credential-like value created by the app for copying and use outside the app.
_Avoid_: Stored secret, saved secret

**Password**:
A human-usable generated secret intended for account authentication.
_Avoid_: Passcode, key

**PIN**:
A numeric-only generated secret with leading zeroes allowed.
_Avoid_: Code, OTP

**JWT Secret**:
A cryptographic signing secret intended for HMAC-based JWT signing.
_Avoid_: JWT token, API key

**Bit Length**:
The selected size of a JWT secret before Base64URL encoding, measured in bits from 32 to 512.
_Avoid_: String length, output length

**Strength Estimate**:
A local calculation that summarizes a password's entropy, length, and charset size.
_Avoid_: Audit, guarantee, validation

**Character Class**:
A selectable group of characters used to generate a random password, such as lowercase letters, uppercase letters, numbers, or symbols.
_Avoid_: Charset, bucket

**Memorable Password**:
A generated password optimized for readability while still respecting the selected maximum length.
_Avoid_: Passphrase, sentence password

## Relationships

- A **Generated Secret** can be a **Password**, **PIN**, or **JWT Secret**.
- A random-mode **Password** must include at least one character from each enabled **Character Class**.
- A **Memorable Password** must never exceed the selected maximum length.
- A **Strength Estimate** describes exactly one manually entered **Password**, not an automatically generated password.
- A **JWT Secret** is generated in Base64URL format from a selected **Bit Length**.
- A **Generated Secret** is never sent to the health function or any other API.
- User settings and **Generated Secret** values are not persisted in browser storage.

## Example dialogue

> **Dev:** "Should the health function validate a generated secret?"
> **Domain expert:** "No — a **Generated Secret** must stay local to the browser. The health function only verifies deployment."

## Flagged ambiguities

- "Secret" can mean any credential-like value, so use **JWT Secret** when referring specifically to JWT signing material and **Generated Secret** for the broader category.
