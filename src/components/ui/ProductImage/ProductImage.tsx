import React from 'react';
import './ProductImage.css';

// Пропсы для компонента ProductImage
interface ProductImageProps {
  src: string;
  alt: string;
  className?: string;
}

/**
 * Компонент ProductImage - отображает изображение товара
 * Может использоваться в различных компонентах для отображения товаров
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.src - URL изображения
 * @param props.alt - Альтернативный текст для изображения
 * @param props.className - Дополнительные CSS классы
 * 
 * @returns Элемент изображения товара
 */
const ProductImage: React.FC<ProductImageProps> = ({ src, alt, className = '' }) => {
  return (
    <div className={`product-image ${className}`.trim()}>
      <img 
        src={src} 
        alt={alt}
        className="product-image__img"
      />
    </div>
  );
};

export default ProductImage;
