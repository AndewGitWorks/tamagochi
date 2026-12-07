import { AuthLayout, AuthSwitch, LoginForm } from '@/features/auth/ui';

import styles from './LoginPage.module.css';

export const LoginPage = () => {
  return (
    <AuthLayout>
      <header className={styles.headerLogin}>
        <h1 className={styles.title}>Авторизация</h1>
        <p className={styles.description}>Заполните данные, чтобы войти в аккаунт</p>
      </header>
      <LoginForm />
      <AuthSwitch to="/registration" text="У вас нет акккаунта?" linkText="Зарегистрироваться" />
    </AuthLayout>
  );
};
