import PropTypes from 'prop-types';

function Voiture({ marque, modele, couleur }) {
  const styleVoiture = {
    border: '2px solid black',
    padding: '10px',
    margin: '10px',
    backgroundColor: couleur,
    color: 'white',
    textShadow: '1px 1px 2px black',
    borderRadius: '10px',
    width: '250px',
    display: 'inline-block'
  };

  return (
    <div style={styleVoiture}>
      <p>{marque} {modele}</p>
      <p>Couleur: {couleur}</p>
    </div>
  );
}

Voiture.propTypes = {
  marque: PropTypes.string.isRequired,
  modele: PropTypes.string.isRequired,
  couleur: PropTypes.string.isRequired,
};

export default Voiture;