import MusicCard from "../components/MusicCard";
import { useState } from "react";

interface Song {
  title: string;
  src: string;
}

interface Artist {
  name: string;
  img: string;
  desc: string;
  songs: Song[];
}

function Music() {
  const artists: Artist[] = [
    {
      name: 'BIBI – Scott and Zelda',
      img: 'https://i.scdn.co/image/ab67616d0000b273aed0f31dcd91c3c0a4a6ca73',
      desc: 'K-R&B, Contemporary R&B',
      songs: [
        {
          title: 'Scott and Zelda',
          src: 'https://open.spotify.com/embed/track/1MJyiTlVdSLAjI9aclZ3hL?utm_source=generator',
        },
      ],
    },
    {
      name: 'The Haunt – CIGARETTES & Feelings',
      img: 'https://i.scdn.co/image/ab67616d0000b273a7a018be6651bc4442dfeec0',
      desc: 'Indie rock emocional',
      songs: [
        {
          title: 'CIGARETTES & Feelings',
          src: 'https://open.spotify.com/embed/track/1HhKB5bR5r0zCpcYQ8N6Dt?utm_source=generator',
        },
      ],
    },
    {
      name: 'Bad English – Straight to Your Heart',
      img: 'https://i.scdn.co/image/ab67616d0000b273cf1f537343df774bb2c2466f',
      desc: 'Rock ochentero',
      songs: [
        {
          title: 'Straight to Your Heart',
          src: 'https://open.spotify.com/embed/track/3FUnv761z4m18RjaObRxmV?utm_source=generator',
        },
      ],
    },
    {
      name: 'Antílopez – Peligro de Extinción',
      img: 'https://i.scdn.co/image/ab67616d0000b27397b841bd55e46a2ee6f12506',
      desc: 'Fusión poética española',
      songs: [
        {
          title: 'Peligro de Extinción',
          src: 'https://open.spotify.com/embed/track/2TcsFwwLeyArLCuSUak8LX?utm_source=generator',
        },
      ],
    },
    {
      name: 'Stromae – Alors on danse',
      img: 'https://i.scdn.co/image/ab67616d0000b273a5bf4ae55c75f4a1d9454e45',
      desc: 'Electropop europeo',
      songs: [
        {
          title: 'Alors on danse',
          src: 'https://open.spotify.com/embed/track/2GYHyAoLWpkxLVa4oYTVko?utm_source=generator',
        },
      ],
    },
    {
      name: 'Social Repose – Somebody That I Used To Know',
      img: 'https://i.scdn.co/image/ab67616d0000b273698af7ef75a9241789770622',
      desc: 'Cover alternativo',
      songs: [
        {
          title: 'Somebody That I Used To Know',
          src: 'https://open.spotify.com/embed/track/28JdkidH2iLSzxVGo8swzp?utm_source=generator',
        },
      ],
    },
    {
      name: 'Alec Benjamin – If We Have Each Other',
      img: 'https://i.scdn.co/image/ab67616d0000b273459d675aa0b6f3b211357370',
      desc: 'Pop narrativo',
      songs: [
        {
          title: 'If We Have Each Other',
          src: 'https://open.spotify.com/embed/track/01CtYKoAC0BbFGRbHmvYIk?utm_source=generator',
        },
      ],
    },
    {
      name: 'Shawn Mendes – Stitches',
      img: 'https://www.lahiguera.net/musicalia/artistas/shawn_mendes/disco/6644/shawn_mendes_handwritten-portada.jpg',
      desc: 'Pop juvenil',
      songs: [
        {
          title: 'Stitches',
          src: 'https://open.spotify.com/embed/track/5jsw9uXEGuKyJzs0boZ1bT?utm_source=generator',
        },
      ],
    },
    {
      name: 'Cristian Castro – Azul',
      img: 'https://i.scdn.co/image/ab67616d0000b273e6d27eea95a12bc3dbaf4eaf',
      desc: 'Balada romántica latina',
      songs: [
        {
          title: 'Azul',
          src: 'https://open.spotify.com/embed/track/6pHCJmx9FXnMwEqB0LWUEH?utm_source=generator',
        },
      ],
    },
  ];

  const [currentSong, setCurrentSong] = useState<Song | null>(null);

  const handlePlaySong = (song: Song) => {
    setCurrentSong(song);
  };

  return (
    <div className="music card p-4 shadow mx-auto text-center" style={{ maxWidth: '1000px' }}>
      <h1 className="display-4 text-success mb-3">Canciones Destacadas</h1>
      <p className="lead">Explora y reproduce música de distintos géneros</p>

      <div className="row g-4 justify-content-center">
        {artists.map((artist, idx) => (
          <div className="col-12 col-md-4" key={idx}>
            <MusicCard
              name={artist.name}
              img={artist.img}
              desc={artist.desc}
              songs={artist.songs}
              onPlaySong={handlePlaySong}
            />
          </div>
        ))}
      </div>

      {currentSong && (
        <div className="mt-4">
          <h2 className="h4">Reproduciendo: {currentSong.title}</h2>
          <iframe
            src={currentSong.src}
            width="100%"
            height="80"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            style={{ border: 'none' }}
          />
        </div>
      )}
    </div>
  );
}

export default Music;