// src/pages/CheckoutForm.jsx
import { useState } from 'react';
import { useFormik } from 'formik';
import { checkoutSchema } from '../utils/validationSchema.jsx';
import InputField from '../components/InputField.jsx';
import ConfirmationModal from '../components/ConfirmationModal.jsx';

export default function CheckoutForm() {
  const [showModal, setShowModal] = useState(false);

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      address: '',
      phone: '',
      cardNumber: '',
      expiry: '',
      cvv: ''
    },
    validationSchema: checkoutSchema,
    onSubmit: () => setShowModal(true),
  });

  const handleCloseModal = () => {
    setShowModal(false);
    formik.resetForm();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-teal-100 to-purple-100 p-4">
      <form
        onSubmit={formik.handleSubmit}
        className="form-container"
      >
        <h1 className="text-2xl font-bold mb-6 text-center">Checkout Form</h1>

        <InputField
          label="Name"
          name="name"
          type="text"
          formik={formik}
          placeholder="John Doe"
          className={formik.touched.name && formik.errors.name ? 'error' : ''}
        />
        <InputField
          label="Email"
          name="email"
          type="email"
          formik={formik}
          placeholder="example@mail.com"
          className={formik.touched.email && formik.errors.email ? 'error' : ''}
        />
        <InputField
          label="Address"
          name="address"
          type="text"
          formik={formik}
          placeholder="123 Street, City"
          className={formik.touched.address && formik.errors.address ? 'error' : ''}
        />
        <InputField
          label="Phone Number"
          name="phone"
          type="text"
          formik={formik}
          placeholder="1234567890"
          className={formik.touched.phone && formik.errors.phone ? 'error' : ''}
        />
        <InputField
          label="Card Number"
          name="cardNumber"
          type="text"
          formik={formik}
          placeholder="1234 5678 9012 3456"
          className={formik.touched.cardNumber && formik.errors.cardNumber ? 'error' : ''}
        />
        <InputField
          label="Expiry Date (MM/YY)"
          name="expiry"
          type="text"
          formik={formik}
          placeholder="MM/YY"
          className={formik.touched.expiry && formik.errors.expiry ? 'error' : ''}
        />
        <InputField
          label="CVV"
          name="cvv"
          type="password"
          formik={formik}
          placeholder="123"
          className={formik.touched.cvv && formik.errors.cvv ? 'error' : ''}
        />

        <button
          type="submit"
          disabled={!formik.isValid || !formik.dirty}
          className={`primary mt-4`}
        >
          Submit
        </button>
      </form>

      <ConfirmationModal
        open={showModal}
        onClose={handleCloseModal}
        data={formik.values}
      />
    </div>
  );
}
