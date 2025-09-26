// src/utils/validationSchema.jsx
import * as Yup from 'yup';

export const checkoutSchema = Yup.object().shape({
  name: Yup.string().min(2, 'At least 2 characters').required('Required'),
  email: Yup.string().email('Invalid email format').required('Required'),
  address: Yup.string().min(10, 'At least 10 characters').required('Required'),
  phone: Yup.string()
    .matches(/^\d{10}$/, 'Must be exactly 10 digits')
    .required('Required'),
  cardNumber: Yup.string()
    .matches(/^\d{16}$/, 'Must be 16 digits')
    .required('Required'),
  expiry: Yup.string()
    .matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'MM/YY format')
    .test('future', 'Must be a future date', val => {
      if (!val) return false;
      const [mm, yy] = val.split('/').map(Number);
      const now = new Date();
      const expDate = new Date(2000 + yy, mm, 0);
      return expDate > now;
    })
    .required('Required'),
  cvv: Yup.string().matches(/^\d{3}$/, '3 digits').required('Required'),
});
