export const layouts = ['Прямая', 'Угловая', 'С островом', 'Пока не знаю']
export const finishes = ['МДФ', 'МДФ с покрытием NORMA', 'Нужна консультация']
export const channels = ['WhatsApp', 'Telegram', 'VK']

export function validate(data, step = 4) {
  const { kind, name, phone, address, layout, length, measure, finish, channel, consent } = data
  if (!['estimate','callback','visit'].includes(kind)) return 'Уточните тип заявки.'
  if (kind === 'estimate') {
    if (!layouts.includes(layout)) return 'Выберите планировку.'
    if (step >= 2 && measure !== true && (typeof length !== 'string' || !/^\d{1,4}$/.test(length) || Number(length) < 1)) return 'Укажите длину в сантиметрах или выберите замер.'
    if (step >= 3 && !finishes.includes(finish)) return 'Выберите фасад или консультацию.'
    if (step < 4) return ''
    if (!channels.includes(channel)) return 'Выберите мессенджер.'
  } else if (typeof name !== 'string' || !/^[\p{L} ’'-]{2,60}$/u.test(name.trim()) || !/\p{L}/u.test(name)) {
    return 'Введите имя буквами.'
  }
  if (typeof phone !== 'string' || !/^\d{10}$/.test(phone) || /^(\d)\1{9}$/.test(phone)) return 'Введите 10 цифр номера после +7.'
  if (kind === 'visit' && (typeof address !== 'string' || address.trim().length < 4 || address.length > 200 || !/\p{L}/u.test(address))) return 'Укажите адрес для замера.'
  if (consent !== true) return 'Подтвердите согласие на обработку данных.'
  return ''
}
