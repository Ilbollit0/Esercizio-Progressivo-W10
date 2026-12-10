import { createContext } from 'react';

// useContext: il tema arriva alla navbar senza passarlo di props in props.
// Questo valore di default si usa solo se manca il Provider in App.
export const ThemeContext = createContext({
	theme: 'light',
	toggleTheme: () => {},
});
