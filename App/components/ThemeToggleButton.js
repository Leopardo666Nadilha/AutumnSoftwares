import { useTheme } from '../context/ThemeContext';
import { BsSun, BsMoon } from 'react-icons/bs';
import styles from './ThemeToggleButton.module.css';

// Os dois ícones são renderizados e o CSS mostra o certo conforme a classe
// .dark no <html> (aplicada pelo ThemeScript antes da hidratação). Assim o
// ícone já nasce correto, sem trocar de lua para sol depois de carregar.
const ThemeToggleButton = () => {
  const { toggleTheme } = useTheme();

  return (
    <button type="button" onClick={toggleTheme} className={styles.themeToggleButton} aria-label="Alternar tema">
      <BsMoon className={styles.moon} aria-hidden="true" />
      <BsSun className={styles.sun} aria-hidden="true" />
    </button>
  );
};

export default ThemeToggleButton;
