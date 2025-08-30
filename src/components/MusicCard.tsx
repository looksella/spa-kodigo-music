interface MusicCardProps {
  name: string;
  img: string;
  desc: string;
  songs: { title: string; src: string }[];
  onPlaySong: (song: { title: string; src: string }) => void;
}

// Componente para mostrar la tarjeta de un artista y sus canciones
function MusicCard({ name, img, desc, songs, onPlaySong }: MusicCardProps) {
  return (
    <div className="card shadow-sm h-100">
      <img src={img} alt={name} className="card-img-top" />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{name}</h5>
        <p className="card-text flex-grow-1">{desc}</p>
        <h6 className="card-subtitle mb-2 text-muted">Canciones:</h6>
        <ul>
          {songs.map((song, idx) => (
            <li key={idx}>
              <button onClick={() => onPlaySong(song)}>{song.title}</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default MusicCard;