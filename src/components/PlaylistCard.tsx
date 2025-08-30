interface PlaylistCardProps {
  title: string;
  img: string;
  description: string;
}
// Componente para mostrar la tarjeta de una playlist
function PlaylistCard({ title, img, description }: PlaylistCardProps) {
  return (
    <div className="card shadow-sm h-100">
      <img src={img} alt={title} className="card-img-top" />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{title}</h5>
        <p className="card-text flex-grow-1">{description}</p>
      </div>
    </div>
  );
}

export default PlaylistCard;