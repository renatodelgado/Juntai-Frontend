import { createGlobalStyle } from 'styled-components';

export const GlobalStyle = createGlobalStyle`
  *, *::before, *::after { box-sizing: border-box; }
  body {
    margin: 0;
    min-width: 320px;
    background: ${({ theme }) => theme.colors.background};
    color: ${({ theme }) => theme.colors.darkSlateBlue};
    font-family: ${({ theme }) => theme.fonts.body};
    line-height: 1.6;
  }
  button, input, textarea, select { font: inherit; }
  h1, h2, h3, h4, h5, h6 {
    font-family: ${({ theme }) => theme.fonts.heading};
    font-weight: 700;
    line-height: 1.2;
  }
  a {
    color: inherit;
    text-underline-offset: 0.2em;
    text-decoration-thickness: 2px;
  }
  a:hover { text-decoration-color: ${({ theme }) => theme.colors.terracotta}; }
  ::selection {
    background: ${({ theme }) => theme.colors.darkSlateBlue};
    color: ${({ theme }) => theme.colors.white};
  }
  :focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 4px;
  }
  .skip-link {
    position: fixed;
    top: 0.5rem;
    left: 0.5rem;
    z-index: 1000;
    padding: 0.75rem 1rem;
    background: #fff;
    color: #282043;
    transform: translateY(-200%);
  }
  .skip-link:focus { transform: none; }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      scroll-behavior: auto !important;
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
  img { display: block; max-width: 100%; }
`;
