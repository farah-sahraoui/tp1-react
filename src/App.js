import HelloWorld from './HelloWorld';
import Greeting from './Greeting';
import Profil from './Profil';
import Voiture from './Voiture';
import ListeCourses from './ListeCourses';

function App() {
  const utilisateur = {
    nom: 'Sahraoui Farah',
    photo: '/user.png',
    titre: 'Développeuse React'
  };

  const courses1 = ['Pain', 'Lait', 'Œufs', 'Beurre', 'Fromage'];
  const courses2 = ['Cahiers', 'Stylos', 'Règle', 'Gomme', 'Crayons'];
  const courses3 = ['Pommes', 'Bananes', 'Oranges', 'Raisins'];

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <HelloWorld />

      <div style={{ backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '10px', margin: '20px 0' }}>
        <Greeting prenom="Yasser" />
        <Greeting prenom="Hassna" />
        <Greeting prenom="Meryem" />
      </div>

      <Profil utilisateur={utilisateur} taille={150} />

      <h2 style={{ color: '#2c3e50', marginTop: '30px' }}>🚘 Notre Garage :</h2>
      <div>
        <Voiture marque="Toyota" modele="Yaris" couleur="rouge" />
        <Voiture marque="Renault" modele="Clio" couleur="bleue" />
        <Voiture marque="Peugeot" modele="208" couleur="verte" />
        <Voiture marque="Tesla" modele="Model 3" couleur="noire" />
      </div>

      <h2 style={{ color: '#2c3e50', marginTop: '30px' }}> Nos Listes :</h2>
      <ListeCourses elements={courses1} titre="Courses alimentaires" />
      <ListeCourses elements={courses2} titre=" Fournitures scolaires" />
      <ListeCourses elements={courses3} titre=" Fruits" />
    </div>
  );
}

export default App;