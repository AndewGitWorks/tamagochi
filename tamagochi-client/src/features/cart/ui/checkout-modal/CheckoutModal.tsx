import { zodResolver } from '@hookform/resolvers/zod';
import { useForm, type SubmitHandler } from 'react-hook-form';

import { formatOrderPrice } from '@/entities/order';
import { Button, Modal, TextField } from '@/shared/ui';

import {
  checkoutSchema,
  type CheckoutFields,
} from '../../utils/checkoutValidationSchema';
import styles from './CheckoutModal.module.css';

type CheckoutModalProps = {
  fullName: string;
  phoneNumber: string;
  address: string;
  totalPrice: number;
  onClose: () => void;
  onSubmit: SubmitHandler<CheckoutFields>;
};

export const CheckoutModal = ({
  fullName,
  phoneNumber,
  address,
  totalPrice,
  onClose,
  onSubmit,
}: CheckoutModalProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutFields>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName,
      phoneNumber,
      address,
      apartment: '',
      floor: '',
      intercom: '',
      courierComment: '',
      paymentMethod: 'cash',
    },
  });

  return (
    <Modal title="Оформление заказа" onClose={onClose}>
      <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
        <TextField
          label="Ваше ФИО"
          placeholder="Иванов Иван Иванович"
          {...register('fullName')}
          error={errors.fullName?.message}
        />
        <TextField
          type="tel"
          label="Ваш телефон"
          placeholder="+79991234567"
          {...register('phoneNumber')}
          error={errors.phoneNumber?.message}
        />
        <TextField
          label="Адрес получателя"
          placeholder="г. Москва, ул. Стартовая, д. 6"
          {...register('address')}
          error={errors.address?.message}
        />

        <div className={styles.addressDetails}>
          <TextField
            placeholder="Квартира"
            {...register('apartment')}
            error={errors.apartment?.message}
          />
          <TextField
            placeholder="Этаж"
            {...register('floor')}
            error={errors.floor?.message}
          />
          <TextField
            placeholder="Домофон"
            {...register('intercom')}
            error={errors.intercom?.message}
          />
        </div>

        <TextField
          label="Комментарий для курьера"
          placeholder="Не звоните в дверь, а позвоните на телефон"
          {...register('courierComment')}
          error={errors.courierComment?.message}
        />

        <fieldset className={styles.paymentMethod}>
          <legend className={styles.paymentTitle}>Способ оплаты:</legend>

          <label className={styles.paymentOption}>
            <span>Наличными</span>
            <input type="radio" value="cash" {...register('paymentMethod')} />
          </label>
          <label className={styles.paymentOption}>
            <span>Картой</span>
            <input type="radio" value="card" {...register('paymentMethod')} />
          </label>
        </fieldset>

        <div className={styles.total}>
          <span>Итого:</span>
          <span>{formatOrderPrice(totalPrice)}</span>
        </div>

        <Button
          className={styles.submitButton}
          title="Оформить заказ"
          type="submit"
          disabled={isSubmitting}
        />
      </form>
    </Modal>
  );
};
