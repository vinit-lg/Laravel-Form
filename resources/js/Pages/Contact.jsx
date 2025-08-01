import React, { useState } from 'react';
import { useForm } from '@inertiajs/react';

export default function Contact() {
    const { data, setData, post, processing, errors } = useForm({
        name: '',
        email: '',
        phone: '',
        message: '',
    });

    const [success, setSuccess] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        post('/submit-form', {
            onSuccess: () => {
                setSuccess(true);
                setData({ name: '', email: '', phone: '', message: '' });
            },
        });
    };

    return (
        <div style={{ backgroundColor: '#d0ebff', minHeight: '100vh', padding: '20px' }}>
            <h1 style={{ textAlign: 'center', marginTop: '20px', fontFamily: 'Arial, sans-serif' }}>
                Laravel to handle form
            </h1>

            <div
                style={{
                    maxWidth: '500px',
                    margin: '40px auto',
                    backgroundColor: 'rgba(0, 0, 0, 0.8)',
                    padding: '30px',
                    borderRadius: '10px',
                    color: 'white',
                }}
            >
                <h2 style={{ textAlign: 'center', marginBottom: '20px' }}>Contact Form</h2>

                {success && <div style={{ color: 'lime', marginBottom: '10px' }}>Form submitted successfully!</div>}

                <form onSubmit={handleSubmit}>
                    <label>Name:</label>
                    <input
                        type="text"
                        value={data.name}
                        onChange={(e) => setData('name', e.target.value)}
                        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                    />
                    {errors.name && <div style={{ color: 'red' }}>{errors.name}</div>}

                    <label>Email:</label>
                    <input
                        type="email"
                        value={data.email}
                        onChange={(e) => setData('email', e.target.value)}
                        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                    />
                    {errors.email && <div style={{ color: 'red' }}>{errors.email}</div>}

                    <label>Phone:</label>
                    <input
                        type="text"
                        value={data.phone}
                        onChange={(e) => setData('phone', e.target.value)}
                        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                    />
                    {errors.phone && <div style={{ color: 'red' }}>{errors.phone}</div>}

                    <label>Message:</label>
                    <textarea
                        value={data.message}
                        onChange={(e) => setData('message', e.target.value)}
                        style={{ width: '100%', padding: '10px', marginBottom: '10px' }}
                    ></textarea>
                    {errors.message && <div style={{ color: 'red' }}>{errors.message}</div>}

                   <button
  type="submit"
  disabled={processing}
  style={{
    background: 'linear-gradient(to right, #4facfe, #00f2fe)',
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '8px',
    cursor: 'pointer',
    fontWeight: 'bold',
    marginTop: '10px'
  }}
>
  {processing ? 'Submitting...' : 'Submit'}
</button>

                </form>
            </div>
        </div>
    );
}
