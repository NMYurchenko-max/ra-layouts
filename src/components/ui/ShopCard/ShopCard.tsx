import React from 'react';
import type { ShopCardProps } from '../../../models/types';
import './ShopCard.css';

/**
 * Компонент ShopCard - отображает карточку товара
 * Используется в карточном представлении товаров
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.product - Данные товара для отображения
 * 
 * @returns Элемент карточки товара
 */
const ShopCard: React.FC<ShopCardProps> = ({ product }) => {
  return (
    <div className="shop-card">
      {/* Заголовок карточки с названием товара */}
      <h3 className="shop-card__title">{product.name}</h3>
      
      {/* Изображение товара */}
      <div className="shop-card__image-container">
        <img 
          src={product.img} 
          alt={product.name}
          className="shop-card__image"
        />
      </div>
      
      {/* Информация о товаре */}
      <div className="shop-card__info">
        {/* Цвет товара */}
        <span className="shop-card__color">{product.color}</span>
        
        {/* Цена товара */}
        <span className="shop-card__price">${product.price}</span>
        
        {/* Кнопка добавления в корзину */}
        <button className="shop-card__button">ADD TO CART</button>
      </div>
    </div>
  );
};

export default ShopCard;
