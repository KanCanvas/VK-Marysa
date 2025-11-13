import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';

const loginSchema = z.object({
  email: z.string().email('Invalid email').min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type RegisterForm = z.infer<typeof loginSchema>;

export const Login = () => {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(loginSchema),
  });
  const [, setLogin] = useState("");

  const onSubmit = async (data: RegisterForm) => {
    console.log('Form data:', data);
    try {
      const response = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      console.log('Response:', response);

      if (response.ok) {
        const result = await response.json();
        localStorage.setItem('token', result.token);
        navigate('/profile');

        setLogin(result);
      } else {
        const errorText = await response.text();
        alert(`Error during login: ${errorText}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error during login');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='auth-form'>
      <div className='auth-form-group'>
        <label className='auth-form-label'>Email</label>
        <input 
          type="email" 
          placeholder="Введите ваш email"
          {...register('email')} 
          className='auth-form-input'
        />
        {errors.email && <span className='auth-form-error'>{errors.email.message}</span>}
      </div>
      
      <div className='auth-form-group'>
        <label className='auth-form-label'>Пароль</label>
        <input 
          type="password" 
          placeholder="Введите ваш пароль"
          {...register('password')} 
          className='auth-form-input'
        />
        {errors.password && <span className='auth-form-error'>{errors.password.message}</span>}
      </div>
      
      <button type="submit" className='auth-form-button'>
        Войти в аккаунт
      </button>
    </form>
  );
};
