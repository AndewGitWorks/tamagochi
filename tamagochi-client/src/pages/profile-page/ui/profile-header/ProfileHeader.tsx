import { EditIcon } from '@/assets/icons';
import { Button } from '@/shared/ui';

import styles from './ProfileHeader.module.css';

type ProfileHeaderProps = {
  name: string;
  surname: string;
  address: string;
  ordersCount: number;
  onLogout: () => void;
};

export const ProfileHeader = ({
  name,
  surname,
  address,
  ordersCount,
  onLogout,
}: ProfileHeaderProps) => {
  return (
    <div className={styles.pageHeader}>
      <div className={styles.profileTopBar}>
        <h1 className={styles.profileName}>
          {name} {surname}
        </h1>
        <Button
          type="button"
          title="Выйти"
          className={styles.logoutButton}
          onClick={onLogout}
        />
      </div>

      <div className={styles.profileDetails}>
        <div className={`${styles.card} ${styles.addressCard}`}>
          <div className={styles.contentAddress}>
            <span className={styles.addressTitle}>Ваш адрес доставки:</span>
            <EditIcon />
          </div>
          <p className={styles.addressDetails}>{address || 'Адрес не указан'}</p>
        </div>

        <div className={`${styles.card} ${styles.ordersCard}`}>
          <div className={styles.contentOrders}>
            <span className={styles.ordersTitle}>Кол-во заказов:</span>
            <span className={styles.ordersCount}>{ordersCount}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
