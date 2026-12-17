export type Topic = { id: string; title: string; text: string; channels: ('email' | 'push' | 'sms')[] };

export const topics: Topic[] = [
  { id: 'promo', title: 'Aksiyalar və məsləhətlər', text: 'Faydalı məsləhətləri və xüsusi endirimləri qaçırmayın!', channels: ['email', 'push', 'sms'] },
  { id: 'products', title: 'Yolla məhsulları', text: 'Digər məhsullarımızdan istifadə etmirsinizsə, xoşunuza gələ biləcək təklifləri sizə göndərəcəyik.', channels: ['email', 'push', 'sms'] },
  { id: 'travel', title: 'Səyahət edirəm', text: 'Xaricdə olduğunuz yerə görə yerli nəqliyyat təklifləri alın.', channels: ['email', 'push', 'sms'] },
  { id: 'partner', title: 'Tərəfdaş təklifləri', text: 'Yolla-nın etibarlı tərəfdaşlarından gələn təklifləri qaçırmayın.', channels: ['email', 'push', 'sms'] },
  { id: 'tips', title: 'Tövsiyələr', text: 'Ən çox getdiyiniz yerlərə səyahətlər üçün uyğun tövsiyələr alın.', channels: ['push'] },
  { id: 'planned', title: 'Planlı səyahətlər', text: 'Planlı səyahətlərinizlə bağlı xatırlatma və yenilikləri alın.', channels: ['email', 'push', 'sms'] },
];

export const channelLabel = { email: 'E-poçt', push: 'Push bildiriş', sms: 'SMS' } as const;
