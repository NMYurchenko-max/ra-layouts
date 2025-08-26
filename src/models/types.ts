export interface Product {
  name: string;
  price: string;
  color: string;
  img: string;
  category: string; // Добавлено свойство category
}

// Тип для режима отображения (карточки или список)
/**
 * Представляет возможные режимы просмотра для отображения элементов.
 * Может быть либо «карты» для макета карт, похожей на сетку, либо «списка» для линейного макета списка.
 */
export type ViewMode = 'cards' | 'list';

// Пропсы для компонента IconSwitch
/**
 * Интерфейс для реквизита компонента IconsWitch.
 * Определяет значок для отображения и функцию обратного вызова, чтобы вызвать, когда переключатель переключается.
 * @property {('view_module' | 'view_list')} значок -значок для отображения, либо 'view_module' или 'view_list'.
 * @property {() => void} onswitch -функция обратного вызова, чтобы вызвать, когда переключатель переключается.
 */
/**
 * Реквизит для компонента IconsWitch.
 * @property {('view_module' | 'view_list')} значок -значок для отображения, либо 'view_module' или 'view_list'.
 * @property {() => void} onswitch -функция обратного вызова, которая будет вызвана при переключении значка.
 */
export interface IconSwitchProps {
  icon: 'view_module' | 'view_list';
  onSwitch: () => void;
}

// Пропсы для компонента CardsView
/**
 * Реквизит для компонента Cardsview.
 * @property {product []} карты -массив объектов продукта, которые будут отображаться в представлении.
 */
export interface CardsViewProps {
  cards: Product[];
}

// Пропсы для компонента ListView
/**
 * Реквизит для компонента ListView.
 * @property Items -массив объектов продукта, которые будут отображаться в списке.
 */
export interface ListViewProps {
  items: Product[];
}

// Пропсы для компонента ShopCard
/**
 * IИнтерфейс для реквизита компонента магазина. *
 * @property {Product} Продукт -объект продукта, который будет отображаться в магазине.
 */
export interface ShopCardProps {
  product: Product;
}

// Пропсы для компонента ShopItem
/**
 * Интерфейс для реквизита компонента элемента магазина. 
 * @property {Product} product - Объект продукта, связанный с предметом магазина.
 */
export interface ShopItemProps {
  product: Product;
}

// Состояние компонента Store
/**
 * Представляет состояние прикладного магазина.
 * Содержит текущий режим просмотра приложения.
 */
export interface StoreState {
  viewMode: ViewMode;
}
