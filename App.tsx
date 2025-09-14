import React from 'react';
import { registerRootComponent } from 'expo';
import RootLayout from './app/_layout';

function App() {
  return <RootLayout />;
}

registerRootComponent(App);
