import Image from "next/image";
import styles from "./ProjectCard.module.css";

const ProjectCard = ({ title, description, imageUrl }) => {
  return (
    <div className={styles.card}>
      <Image src={imageUrl} alt={title} width={300} height={200} />
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
  );
};

export default ProjectCard;
