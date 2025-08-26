import React from 'react';
import type { ListViewProps } from '../../../models/types';
import ShopItem from '../../ui/ShopItem/ShopItem';
import './ListView.css';

/**
 * Компонент ListView - отображает товары в виде списка
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.items - Массив товаров для отображения
 * 
 * @returns Элемент представления списка
 */
const ListView: React.FC<ListViewProps> = ({ items }) => {
  return (
    <div className="list-view">
      {/* Заголовок раздела */}
      <h2 className="list-view__title">List View</h2>
      
      {/* Список товаров */}
      {items.map((product, index) => (
        <ShopItem 
          key={`${product.name}-${product.color}-${index}`} 
          product={product} 
        />
      ))}
    </div>
  );
};

export default ListView;
