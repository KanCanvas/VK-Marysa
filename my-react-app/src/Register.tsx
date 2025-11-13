import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';

const registerSchema = z.object({
  email: z.string().email('Invalid email').min(1, 'Email is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  name: z.string().min(1, "Name is required"),
});

type RegisterForm = z.infer<typeof registerSchema>;

// Компонент регистрации с библиотекой react-hook-form и zod
export const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema)
  }); 

  // Функция обработки отправки данных на сервер
  const onSubmit = async (data: RegisterForm) => {
    console.log('Data to be sent to server:', data); 

    // Отправка данных на сервер
    try {

      const response = await fetch('http://localhost:5000/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (response.ok) {
        alert('Registration successful!');
      } else {
        const errorText = await response.text();
        alert(`Error during registration: ${errorText}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error during registration');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className='auth-form'>
      <div className='auth-form-group'>
        <label className='auth-form-label'>Имя</label>
        <input 
          type="text" 
          placeholder="Введите ваше имя"
          {...register('name')} 
          className='auth-form-input'
        />
        {errors.name && <span className='auth-form-error'>{errors.name.message}</span>}
      </div>
      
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
        Создать аккаунт
      </button>
    </form>
  );
};

export default Register;

