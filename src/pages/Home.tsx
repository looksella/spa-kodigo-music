import PlaylistCard from "../components/PlaylistCard";
// Componente Home
function Home() {
  const playlists = [
    {
      title: 'Mundo Fitness',
      description: 'Energia para tu rutina de ejercicio con los mejores beats del momento',
      img: 'https://i.scdn.co/image/ab67616d0000b2735ca12e898fac5a6161fbf1df',
    },
    {
      title: 'Good Vibes',
      description: 'Relajate con sonidos suaves y melodias tranquilas para tu mente',
      img: 'https://i.scdn.co/image/ab67706f0000000219b38bfde66a339b8bff7488',
    },
  ];

  return (
    <div className="home card p-4 shadow mx-auto text-center" style={{maxWidth: '900px'}}>
      <h1 className="display-4 text-success mb-3">Kodigo Music</h1>
      <p className="lead">Bienvenido a la plataforma líder de musica digital, mejor que las otras fachas :D. Aquí puedes explorar, escuchar y disfrutar</p>

      <h2 className="h4 mt-4 mb-3">Playlists mas destacadas</h2>
      <div className="row g-4 justify-content-center">
        {playlists.map((pl, idx) => (
          <div className="col-12 col-md-4" key={idx}>
            <PlaylistCard
              title={pl.title}
              description={pl.description}
              img={pl.img}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;