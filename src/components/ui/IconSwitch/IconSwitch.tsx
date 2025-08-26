import React from 'react';
import type { IconSwitchProps } from '../../../models/types';
import './IconSwitch.css';

/**
 * Компонент IconSwitch - переключатель между видами отображения
 * Использует Material Icons для отображения иконок
 * 
 * @component
 * @param props - Свойства компонента
 * @param props.icon - Название иконки (view_module или view_list)
 * @param props.onSwitch - Обработчик переключения вида
 * 
 * @returns Элемент переключателя вида
 */
const IconSwitch: React.FC<IconSwitchProps> = ({ icon, onSwitch }) => {
  return (
    <div className="icon-switch">
      {/* Кнопка переключения с Material Icon */}
      <button 
        className="icon-switch__button"
        onClick={onSwitch}
        aria-label="Переключить вид отображения"
      >
        <span className="material-icons">{icon}</span>
      </button>
    </div>
  );
};

export default IconSwitch;
