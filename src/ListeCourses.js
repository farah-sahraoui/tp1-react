import PropTypes from 'prop-types';

function ListeCourses({ elements, titre }) {
  return (
    <div style={{
      margin: '20px 0',
      padding: '15px',
      border: '1px solid #ccc',
      borderRadius: '10px',
      backgroundColor: '#f9f9f9'
    }}>
      <h3 style={{ color: '#333' }}>{titre || 'Liste de courses :'}</h3>
      <ul style={{ listStyleType: 'none', padding: 0 }}>
        {elements.map((element, index) => (
          <li key={index} style={{
            padding: '8px',
            margin: '5px',
            backgroundColor: '#e3f2fd',
            borderRadius: '5px'
          }}>
             {element}
          </li>
        ))}
      </ul>
    </div>
  );
}

ListeCourses.propTypes = {
  elements: PropTypes.arrayOf(PropTypes.string).isRequired,
  titre: PropTypes.string
};

export default ListeCourses;