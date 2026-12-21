import z from 'zod';

const phoneRegex = /^\+[0-9]{9,14}$/;

export const checkoutSchema = z.object({
  fullName: z
    .string({ error: 'Введите ФИО' })
    .trim()
    .min(3, 'ФИО должно содержать минимум 3 символа'),
  phoneNumber: z
    .string({ error: 'Введите номер телефона' })
    .trim()
    .regex(phoneRegex, 'Используйте формат +79991234567'),
  address: z
    .string({ error: 'Введите адрес доставки' })
    .trim()
    .min(5, 'Адрес должен содержать минимум 5 символов')
    .max(500, 'Адрес не должен превышать 500 символов'),
  apartment: z.string().trim().max(20, 'Максимум 20 символов'),
  floor: z.string().trim().max(20, 'Максимум 20 символов'),
  intercom: z.string().trim().max(20, 'Максимум 20 символов'),
  courierComment: z.string().trim().max(300, 'Максимум 300 символов'),
  paymentMethod: z.enum(['cash', 'card']),
});

export type CheckoutFields = z.infer<typeof checkoutSchema>;
