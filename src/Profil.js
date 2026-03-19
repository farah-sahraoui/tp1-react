import PropTypes from 'prop-types';

function Profil({ utilisateur, taille }) {
  return (
    <div style={{ margin: '10px', padding: '10px', border: '1px solid #ccc' }}>
      <img
        src={utilisateur.photo}
        width={taille}
        height={taille}
        style={{ borderRadius: '50%' }}
        alt={utilisateur.nom}
      />
      <p><strong>{utilisateur.nom}</strong></p>
      <p><em>{utilisateur.titre || 'Étudiant'}</em></p>
    </div>
  );
}

Profil.propTypes = {
  utilisateur: PropTypes.shape({
    nom: PropTypes.string.isRequired,
    photo: PropTypes.string.isRequired,
    titre: PropTypes.string,
  }).isRequired,
  taille: PropTypes.number,
};

Profil.defaultProps = {
  taille: 100,
};

export default Profil;