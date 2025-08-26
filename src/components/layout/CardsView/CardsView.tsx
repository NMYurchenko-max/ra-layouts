import React from 'react';
import type { CardsViewProps } from '../../../models/types';
import ShopCard from '../../ui/ShopCard/ShopCard';
import Grid from '../../ui/Grid/Grid';
import './CardsView.css';

/**
 * Компонент CardsView - отображает товары в виде карточек
 * Использует компонент Grid для сеточного расположения
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.cards - Массив товаров для отображения
 * 
 * @returns Элемент представления карточек
 */
const CardsView: React.FC<CardsViewProps> = ({ cards }) => {
  return (
    <div className="cards-view">
      {/* Заголовок раздела */}
      <h2 className="cards-view__title">Cards View</h2>
      
      {/* Сетка с карточками товаров */}
      <Grid columns={3} gap={20}>
        {cards.map((product, index) => (
          <ShopCard 
            key={`${product.name}-${product.color}-${index}`} 
            product={product} 
          />
        ))}
      </Grid>
    </div>
  );
};

export default CardsView;
