import React from 'react';
import { useContext } from 'react';


import Card from '../UI/Card';
import { useStore } from '../../../hooks-store/store';
import './ProductItem.css';
import { memo } from 'react';
import { toggleFav } from '../../store/actions/products';
// import { ProductsContext } from '../../../context/product-context';

const ProductItem = memo(props => {

  const dispatch = useStore(false)[1]
  // const toggleFav = useContext(ProductsContext).toggleFav

  const toggleFavHandler = () => {
    // toggleFav(props.id)
    dispatch('TOOGLE_FAV', props.id)
  };

  return (
    <Card style={{ marginBottom: '1rem' }}>
      <div className="product-item">
        <h2 className={props.isFav ? 'is-fav' : ''}>{props.title}</h2>
        <p>{props.description}</p>
        <button
          className={!props.isFav ? 'button-outline' : ''}
          onClick={toggleFavHandler}
        >
          {props.isFav ? 'Un-Favorite' : 'Favorite'}
        </button>
      </div>
    </Card>
  );
});

export default ProductItem;
