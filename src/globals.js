// Expose React/ReactDOM as globals so the design-system screens (which were
// authored against the UMD prototype and read `React`, `window.PQIcons`, etc.
// at render time) work unchanged under Vite/ESM. Imported first by main.jsx.
import React from 'react';
import * as ReactDOM from 'react-dom';
import * as ReactDOMClient from 'react-dom/client';

window.React = React;
window.ReactDOM = { ...ReactDOM, ...ReactDOMClient };
