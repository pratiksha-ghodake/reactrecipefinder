import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBarComponent from './components/NavBarComponent';
import HomeComponent from './components/HomeComponent';
import RecipesComponent from './components/RecipesComponent';
import LandingPage from './components/LandingPage';
import FavouriteComponent from './components/FavouriteComponent';
import ContactUsCompenet from './components/ContactUsComponent';
import TrendingComponent from './components/TrendingComponent';



function App() {
  return (
    <BrowserRouter>      
      <NavBarComponent />
      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/home" element={<HomeComponent />} />
          <Route path="/recipes" element={<RecipesComponent />} />
          <Route path="/favorites" element={<FavouriteComponent/>} />
          <Route path="/contactUs" element={<ContactUsCompenet/>}/>
          <Route path="/trending" element={<TrendingComponent/>}/>
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
