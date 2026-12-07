import { AuthLayout, AuthSwitch, RegistrationForm } from '@/features/auth/ui';

import styles from './RegistrationPage.module.css';

export const RegistrationPage = () => {
  return (
    <AuthLayout>
      <header className={styles.headerRegistration}>
        <h1 className={styles.title}>Регистрация</h1>
        <p className={styles.description}>Заполните данные, чтобы зарегистрировать свой аккаунт</p>
      </header>
      <RegistrationForm />
      <AuthSwitch to="/login" text="У вас есть аккаунта?" linkText="Войти" />
    </AuthLayout>
  );
};
