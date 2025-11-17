import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { InisTest } from './InisTest';
import { Profile } from './Profile'; // Ваш компонент профиля
import { Login } from './Login';
import {GenreComponent} from './GenreComponent'
import {CollectionFavoritesFilm} from './CollectionFavoritesFilm';
import { PageFilm } from './PageFilm';
import { DefiniteGenreMovie } from './DefiniteGenreMovie';
import { AccountUser } from './AccountUser';
import './InisTest.css'

const App = () => {
  document.body.style.backgroundColor = "#0d1a28"
  return (
    <div>
      <Router> {/* Оборачиваем все приложение в Router */}
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/genre" element={<GenreComponent></GenreComponent>}></Route>
        <Route path="/" element={<InisTest />} />
        <Route path='/collection' element={<CollectionFavoritesFilm></CollectionFavoritesFilm>} />
        <Route path='pagefilm' element={<PageFilm></PageFilm>}></Route>
        <Route path='/definiteMovie' element={<DefiniteGenreMovie></DefiniteGenreMovie>}></Route>
        <Route path='/account' element={<AccountUser></AccountUser>}></Route>
      </Routes>
    </Router>
    </div>
  );
};

export default App;
