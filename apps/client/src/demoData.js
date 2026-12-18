import rice from './assets/HomePage/Advertise.png';
import noodles from './assets/about/aboutUs.jpg';
import chicken from './assets/Login/Banner.jpg';
import toast from './assets/Login/Banner.png';

export const stalls = [
  { id: 'western', name: "John’s Famous Steaks", centre: 'Clementi 448 Market', unit: '01-08', photo: rice,
    menu: [['Grilled Beef Fried Rice', 750], ['Black Pepper Chicken', 650], ['Crispy Fries', 280]] },
  { id: 'chinese', name: 'Kian Seng Noodles', centre: 'Tiong Bahru Market', unit: '02-14', photo: noodles,
    menu: [['Prawn Mee', 550], ['Char Kway Teow', 500], ['Lor Mee', 480]] },
  { id: 'local', name: 'Ah Heng Coffee Stall', centre: 'Tiong Bahru Market', unit: '02-05', photo: toast,
    menu: [['Kaya Toast & Eggs', 420], ['French Toast', 350], ['Kopi O', 130]] },
  { id: 'malay', name: 'Hani Food Stall', centre: 'Clementi 448 Market', unit: '01-12', photo: chicken,
    menu: [['Nasi Lemak', 480], ['Ayam Penyet', 650], ['Teh Tarik', 170]] },
  { id: 'indian', name: 'Spice Corner', centre: 'Tekka Centre', unit: '01-38',
    menu: [['Egg Prata', 220], ['Chicken Biryani', 650], ['Masala Tea', 180]] },
  { id: 'desserts', name: 'Sweet Bowl', centre: 'Tekka Centre', unit: '01-22',
    menu: [['Chendol', 280], ['Ice Kachang', 250], ['Cheng Tng', 230]] },
];
