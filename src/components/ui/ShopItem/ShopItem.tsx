import React from 'react';
import type { ShopItemProps } from '../../../models/types';
import './ShopItem.css';

/**
 * Компонент ShopItem - отображает товар в списковом представлении
 * Используется в списковом представлении товаров
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.product - Данные товара для отображения
 * 
 * @returns Элемент товара в списке
 */
const ShopItem: React.FC<ShopItemProps> = ({ product }) => {
  return (
    <div className="shop-item">
      {/* Изображение товара */}
      <div className="shop-item__image-container">
        <img 
          src={product.img} 
          alt={product.name}
          className="shop-item__image"
        />
      </div>
      
      {/* Информация о товаре */}
      <div className="shop-item__info">
        {/* Название товара */}
        <h3 className="shop-item__title">{product.name}</h3>
        
        {/* Цвет товара */}
        <span className="shop-item__color">{product.color}</span>
      </div>
      
      {/* Цена товара */}
      <span className="shop-item__price">${product.price}</span>
      
      {/* Кнопка добавления в корзину */}
      <button className="shop-item__button">ADD TO CART</button>
    </div>
  );
};

export default ShopItem;
