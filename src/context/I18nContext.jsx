import { createContext, useContext } from 'react';

const translations = {
  ru: {
    // Navbar
    'navbar.title': 'Умный мини-маркет',
    'navbar.categories': 'Категории',
    'navbar.products': 'Все товары',
    'navbar.hotdeals': 'Горячие предложения',
    'navbar.cart': 'Корзина',
    'navbar.admin': 'Админ',
    'navbar.login': 'Вход',
    'navbar.logout': 'Выход',
    'navbar.dark': 'Темная',
    'navbar.light': 'Светлая',

    // Home
    'home.title': 'Умный мини-маркет',
    'home.subtitle': 'Современный мини-маркет с быстрыми предложениями, чистым каталогом и гладкой оплатой',
    'home.browse': 'Смотреть товары',
    'home.deals': 'Горячие предложения',
    'home.categories': 'Категории товаров',

    // Categories
    'categories.title': 'Категории',
    'categories.search': 'Поиск товаров...',
    'categories.allcats': 'Все категории',
    'categories.price_low': 'Цена: от низкой к высокой',
    'categories.price_high': 'Цена: от высокой к низкой',

    // All Products
    'products.title': 'Все товары',
    'products.search_name': 'Поиск по названию',
    'products.all_cats': 'Все категории',
    'products.min_price': 'Мин. цена',
    'products.max_price': 'Макс. цена',
    'products.image': 'Изображение',
    'products.name': 'Название товара',
    'products.category': 'Категория',
    'products.price': 'Цена',
    'products.discount': 'Скидка %',
    'products.final_price': 'Итоговая цена',
    'products.stock': 'Количество на складе',
    'products.prev': 'Назад',
    'products.next': 'Далее',

    // Hot Deals
    'hotdeals.title': 'Горячие предложения',
    'hotdeals.offer': 'Предложение закончится через:',

    // Cart
    'cart.title': 'Корзина покупок',
    'cart.empty': 'Ваша корзина пуста',
    'cart.each': 'каждый',
    'cart.remove': 'Удалить',
    'cart.promo': 'Промокод (SAVE10 / DEAL20)',
    'cart.apply': 'Применить',
    'cart.subtotal': 'Итого:',
    'cart.discount': 'Скидка по промокоду:',
    'cart.total': 'Итоговая сумма:',
    'cart.checkout': 'Перейти к оплате',

    // Checkout
    'checkout.title': 'Оформление заказа',
    'checkout.address': 'Адрес доставки',
    'checkout.payment': 'Способ оплаты',
    'checkout.cash': 'Наличные',
    'checkout.card': 'Карта',
    'checkout.confirm': 'Подтвердить заказ',
    'checkout.empty_cart': 'Корзина пуста',

    // Order Confirmation
    'order.confirmed': 'Заказ подтвержден ✅',
    'order.thanks': 'Спасибо за покупку в Умном мини-маркете',
    'order.continue': 'Продолжить покупки',

    // Login
    'login.title': 'Вход',
    'login.email': 'Email',
    'login.password': 'Пароль',
    'login.submit': 'Вход',
    'login.demo': 'Демо админ: admin@market.com / admin123',

    // Admin Dashboard
    'admin.title': 'Админ панель',
    'admin.total_products': 'Всего товаров',
    'admin.total_orders': 'Всего заказов',
    'admin.total_revenue': 'Общий доход',
    'admin.revenue_stats': 'Статистика доходов',
    'admin.low_stock': 'Товары на исходе',
    'admin.manage': 'Управление товарами',

    // Admin Products
    'admin.product_mgmt': 'Управление товарами админа',
    'admin.manage_cats': 'Управление категориями',
    'admin.new_cat': 'Название новой категории',
    'admin.add_cat': 'Добавить категорию',
    'admin.add_product': 'Добавить товар',
    'admin.update_product': 'Обновить товар',
    'admin.product_name': 'Название товара',
    'admin.select_cat': 'Выберите категорию',
    'admin.price': 'Цена',
    'admin.discount_pct': 'Скидка %',
    'admin.stock': 'Количество',
    'admin.image_url': 'URL изображения',
    'admin.description': 'Описание',
    'admin.edit': 'Редактировать',
    'admin.delete': 'Удалить',
    'admin.actions': 'Действия',

    // Product Card
    'card.add_to_cart': 'Добавить в корзину',
    'card.price': 'Цена:',
    'card.final': 'Итого:',

    // Toasts
    'toast.added': 'Товар добавлен в корзину',
    'toast.removed': 'Товар удален из корзины',
    'toast.promo_success': 'Промокод применен',
    'toast.promo_invalid': 'Неверный промокод',
    'toast.product_added': 'Товар добавлен',
    'toast.product_updated': 'Товар обновлен',
    'toast.product_deleted': 'Товар удален',
    'toast.category_added': 'Категория добавлена',
    'toast.category_deleted': 'Категория удалена',
    'toast.order_placed': 'Заказ размещен успешно',
    'toast.login_success': 'Успешный вход',
    'toast.login_error': 'Неверный email или пароль',
    'toast.image_uploaded': 'Изображение загружено',
  }
};

const I18nContext = createContext();

export function I18nProvider({ children }) {
  const t = (key) => translations.ru[key] || key;
  return <I18nContext.Provider value={{ t }}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
