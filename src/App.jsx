import RecipeenieLanding from './Home.jsx';
import { Routes, Route } from 'react-router-dom';
import PantryChef from './recipe.jsx';

function App() {
 return(
    <Routes>
      <Route path="/" element={<RecipeenieLanding />} />
      <Route path="/recipe" element={<PantryChef />} />
    </Routes>
 )
}

export default App;