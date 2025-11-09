import React from 'react';
import { Routes, Route } from 'react-router-dom';  // Import Routes and Route

import Navigation from './components/Nav/Navigation';
import ProductsPage from './containers/Products';
import FavoritesPage from './containers/Favorites';

const App = () => {
  return (
    <React.Fragment>
      <Navigation />
      <main>
        <Routes>  {/* Use Routes instead of Switch */}
          {/* Update Route to use the element prop, passing components as JSX */}
          <Route path="/" element={<ProductsPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
        </Routes>
      </main>
    </React.Fragment>
  );
};

export default App;
