import { createRoot } from 'react-dom/client';
import { HashRouter } from 'react-router-dom';
import Demo from '../src/demo';

createRoot(document.getElementById('root')).render(<HashRouter><Demo/></HashRouter>);
