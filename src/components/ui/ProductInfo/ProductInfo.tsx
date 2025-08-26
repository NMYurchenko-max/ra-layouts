import React from 'react';
import './ProductInfo.css';

// Пропсы для компонента ProductInfo
interface ProductInfoProps {
  name: string;
  color: string;
  price: number;
  className?: string;
}

/**
 * Компонент ProductInfo - отображает информацию о товаре
 * Может использоваться в различных компонентах для отображения данных товара
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.name - Название товара
 * @param props.color - Цвет товара
 * @param props.price - Цена товара
 * @param props.className - Дополнительные CSS классы
 * 
 * @returns Элемент с информацией о товаре
 */
const ProductInfo: React.FC<ProductInfoProps> = ({ name, color, price, className = '' }) => {
  return (
    <div className={`product-info ${className}`.trim()}>
      {/* Название товара */}
      <h3 className="product-info__name">{name}</h3>
      
      {/* Цвет товара */}
      <span className="product-info__color">{color}</span>
      
      {/* Цена товара */}
      <span className="product-info__price">${price}</span>
    </div>
  );
};

export default ProductInfo;
