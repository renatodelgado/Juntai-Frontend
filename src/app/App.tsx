import { RouterProvider } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from '@/shared/styles/global';
import { theme } from '@/shared/styles/theme';
import { router } from './router';
import { useEffect } from 'react';

export function App() {
  useEffect(() => {
    let path = router.state.location.pathname;
    let pendingFocus = false;
    const update = () => {
      const heading = document.querySelector('main h1');
      if (heading?.textContent) document.title = `${heading.textContent.trim()} | Juntaí!`;
    };
    const observer = new MutationObserver(update);
    observer.observe(document.getElementById('root')!, { childList: true, subtree: true, characterData: true });
    update();
    const unsubscribe = router.subscribe((state) => {
      if (state.location.pathname !== path) {
        path = state.location.pathname;
        pendingFocus = true;
      }
      if (state.navigation.state === 'idle' && pendingFocus) {
        pendingFocus = false;
        requestAnimationFrame(() => {
          const main = document.querySelector('main');
          if (main && !main.contains(document.activeElement)) {
            main.tabIndex = -1;
            main.focus();
          }
          update();
        });
      }
    });
    return () => { observer.disconnect(); unsubscribe(); };
  }, []);
  return (
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <a className="skip-link" href="#conteudo-principal" onClick={(event) => {
        const main = document.querySelector('main');
        if (main) { event.preventDefault(); main.tabIndex = -1; main.focus(); main.scrollIntoView(); }
      }}>Pular para o conteúdo principal</a>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
