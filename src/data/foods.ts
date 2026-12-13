import { ImageSourcePropType } from 'react-native';


export interface FoodProps {
  key: string;
  name: string;
  image: ImageSourcePropType;
  price: number;
  category: string;
}

export const foods: FoodProps[] = [
  {
    key: '1',
    name: 'Royal Burger',
    image: require('../../assets/images/burger.png'),
    price: 23.50,
    category: 'Hamburguer',
  },
  {
    key: '2',
    name: 'Coca Cola',
    image: require('../../assets/images/cocacola.png'),
    price: 9.50,
    category: 'Drinks',
  },
  {
    key: '3',
    name: 'Ice cream',
    image: require('../../assets/images/ice_cream.png'),
    price: 10.50,
    category: 'Dessert',
  },
  {
    key: '4',
    name: 'Fanta',
    image: require('../../assets/images/fanta.png'),
    price: 8.50,
    category: 'Drinks',
  },
  {
    key: '5',
    name: 'chicken burger',
    image: require('../../assets/images/chicken_burger.png'),
    price: 30.00,
    category: 'Hamburguer'
  },
  {
    key: '6',
    name: 'Cookie',
    image: require('../../assets/images/cookie.png'),
    price: 6,
    category: 'Dessert'
  },
  {
    key: '7',
    name: 'Burger sandwich',
    image: require('../../assets/images/burger_sandwich.png'),
    price: 18.70,
    category: 'Hamburger'
  },
  {
    key: '8',
    name: 'Brownie',
    image: require('../../assets/images/brownie.png'),
    price: 9.70,
    category: 'Dessert'
  },
  {
    key: '9',
    name: 'Pepsi',
    image: require('../../assets/images/pepsi.png'),
    price: 7.50,
    category: 'Drinks'
  },
  {
    key: '10',
    name: 'big burger.png',
    image: require('../../assets/images/big_burger.png'),
    price: 36.00,
    category: 'Hamburger'
  }
];
