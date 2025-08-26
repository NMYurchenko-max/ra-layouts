import { Component } from 'react';
import type { StoreState, ViewMode } from '../../../models/types';
import { products } from '../../../dataSources/localData';
import IconSwitch from '../../ui/IconSwitch/IconSwitch';
import CardsView from '../CardsView/CardsView';
import ListView from '../ListView/ListView';
import './Store.css';

/**
 * Компонент Store - главный компонент приложения магазина
 * Управляет состоянием приложения и переключением между видами отображения
 * 
 * @component
 * @class
 * @extends React.Component
 */
class Store extends Component<unknown, StoreState> {
  /**
   * Конструктор компонента Store
   * Инициализирует начальное состояние компонента
   * 
   * @param props - Свойства компонента
   */
  constructor(props: unknown) {
    super(props);
    
    // Начальное состояние - карточный вид
    this.state = {
      viewMode: 'cards' as ViewMode
    };
  }

  /**
   * Обработчик переключения между видами отображения
   * Меняет состояние viewMode на противоположное
   * 
   * @method
   * @returns {void}
   */
  handleSwitchView = (): void => {
    this.setState(prevState => ({
      viewMode: prevState.viewMode === 'cards' ? 'list' : 'cards'
    }));
  };

  /**
   * Получение названия иконки для текущего режима отображения
   * 
   * @method
   * @returns {'view_module' | 'view_list'} Название иконки
   */
  getIconName = (): 'view_module' | 'view_list' => {
    return this.state.viewMode === 'cards' ? 'view_list' : 'view_module';
  };

  /**
   * Метод рендеринга компонента
   * Отображает переключатель вида и соответствующий компонент отображения
   * 
   * @method
   * @returns Элемент компонента Store
   */
  render() {
    const { viewMode } = this.state;
    const iconName = this.getIconName();

    return (
      <div className="store">
        {/* Заголовок магазина */}
        <header className="store__header">
          <h1 className="store__title">Online Store</h1>
          
          {/* Переключатель вида отображения */}
          <IconSwitch 
            icon={iconName}
            onSwitch={this.handleSwitchView}
          />
        </header>

        {/* Основное содержимое - отображение товаров */}
        <main className="store__content">
          {viewMode === 'cards' ? (
            // Карточное представление товаров
            <CardsView cards={products} />
          ) : (
            // Списковое представление товаров
            <ListView items={products} />
          )}
        </main>
      </div>
    );
  }
}

export default Store;
