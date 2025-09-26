# Frontend_Checkout-Form

A simple checkout form built with React, featuring form validation using Formik and Yup, and a confirmation modal using Headless UI.

libraries Used
...............
React – Frontend framework.
Formik – Form state management and handling.
Yup – Schema-based form validation.
@headlessui/react – Accessible modal component for order confirmation.
CSS  – Styling the form and modal.

Assumptions Made
..................

-> The checkout form includes basic fields: Name, Email, Address, Phone, Card Number, Expiry, CVV.
-> Credit card details are not processed — this is a demo form only, not for production payments.
-> Expiry date validation ensures the date is in MM/YY format and must be in the future.
-> The modal shows only the last 4 digits of the card number for security.

On form submission:-
-> The form remains visible.
-> A confirmation modal pops up showing entered details.
-> After closing the modal, the form resets to initial values.
