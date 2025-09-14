import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import CommonForm from '@/components/common/form';
import { contactFormControls } from '@/config';
import { submitContactMessage } from '@/store/admin/contact-slice';

const initialState = {
  name: '',
  email: '',
  message: ''
};

const ShoppingContact = () => {
  const [formData, setFormData] = useState(initialState);
  const dispatch = useDispatch();

  const { submitting, submitSuccess, error } = useSelector((state) => state.adminContact);

  const onSubmit = (event) => {
    event.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill all fields!');
      return;
    }

    if (!submitting) {
      dispatch(submitContactMessage(formData));
    }
  };

  useEffect(() => {
    if (submitSuccess) {
      toast.success('Your message has been sent successfully!');
      setFormData(initialState);
    }

    if (error) {
      toast.error(error);
    }
  }, [submitSuccess, error]);

  return (
    <div className="container mx-auto p-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800">Contact Us</h1>
        <p className="mt-2 text-gray-600">
          We'd love to hear from you! Fill out the form below to get in touch with us.
        </p>
      </div>

      <div className="mt-8 max-w-4xl mx-auto">
        <CommonForm
          formControls={contactFormControls}
          buttonText={submitting ? 'Sending...' : 'Send Message'}
          formData={formData}
          setFormData={setFormData}
          onSubmit={onSubmit}
          submitting={submitting} 
        />
      </div>

      <div className="mt-12 text-center text-gray-600">
        <p>Or reach us at:</p>
        <p>Email: sarojpgautamchapur@gmail.com</p>
        <p>Phone: 9824213442</p>
        <p>Location: Chandrapur, Rautahat, Nepal</p>
      </div>
    </div>
  );
};

export default ShoppingContact;
