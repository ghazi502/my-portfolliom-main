// components/ProjectCard.js
import Image from 'next/image';

const ProjectCard = ({ title, description, imageUrl }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '10px',
      padding: '20px',
      width: '300px',
      boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
    }}>
      <Image src={imageUrl} alt={title} width={300} height={200} style={{ borderRadius: '10px' }} />
      <h3 style={{ marginTop: '15px' }}>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ProjectCard;
