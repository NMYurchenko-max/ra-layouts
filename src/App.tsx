import Store from './components/layout/Store/Store';
import './App.css';

/**
 * Главный компонент приложения
 * Содержит основной компонент Store с функционалом магазина
 * 
 * @component
 * @returns Элемент главного приложения
 */
function App() {
  return (
    <div className="app">
      {/* Основной компонент магазина */}
      <Store />
    </div>
  );
}

export default App;
