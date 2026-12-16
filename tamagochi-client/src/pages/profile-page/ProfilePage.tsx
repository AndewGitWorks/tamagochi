import { useNavigate } from 'react-router';

import { useOrders } from '@/entities/order';
import { useAccount } from '@/entities/user';
import { logout } from '@/features/auth';
import { useAppDispatch } from '@/shared/store/hooks';
import { Divider } from '@/shared/ui';

import styles from './ProfilePage.module.css';
import { ProfileHeader } from './ui/profile-header/ProfileHeader';
import { ProfileOrders } from './ui/profile-orders/ProfileOrders';

export const ProfilePage = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user, profile, status: accountStatus, error: accountError } = useAccount();
  const { orders, status: ordersStatus, error: ordersError } = useOrders();

  const isLoading =
    accountStatus === 'idle' ||
    accountStatus === 'loading' ||
    ordersStatus === 'idle' ||
    ordersStatus === 'loading';

  const hasError =
    accountStatus === 'failed' ||
    ordersStatus === 'failed' ||
    Boolean(accountError) ||
    Boolean(ordersError);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate('/', { replace: true });
  };

  if (isLoading) {
    return (
      <p className={styles.feedback} role="status">
        Загрузка профиля...
      </p>
    );
  }

  if (hasError || !user || !profile) {
    return (
      <p className={styles.feedback} role="alert">
        Не удалось загрузить профиль
      </p>
    );
  }

  return (
    <div className={styles.profilePage}>
      <ProfileHeader
        name={user.name}
        surname={user.surname}
        address={profile.address}
        ordersCount={profile.ordersCount}
        onLogout={handleLogout}
      />
      <Divider height="2px" color={'var(--color-surface-muted)'} />
      <ProfileOrders orders={orders} />
    </div>
  );
};
