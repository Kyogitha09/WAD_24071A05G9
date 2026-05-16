import { useState } from 'react';

function Player() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [song, setSong] = useState(() => {
    return JSON.parse(localStorage.getItem('currentSong') || 'null') || {
      title: 'Summer Night',
      artist: 'Artist A',
      duration: '3:45',
    };
  });

  const songs = [
    { title: 'Summer Night', artist: 'Artist A', duration: '3:45' },
    { title: 'Rainy Days', artist: 'Artist B', duration: '4:20' },
    { title: 'Mountain Top', artist: 'Artist C', duration: '2:55' },
    { title: 'Deep Ocean', artist: 'Artist D', duration: '5:10' },
  ];

  const changeSong = (direction) => {
    const currentIndex = songs.findIndex(item => item.title === song.title);
    const nextIndex = (currentIndex + direction + songs.length) % songs.length;
    const nextSong = songs[nextIndex];
    setSong(nextSong);
    localStorage.setItem('currentSong', JSON.stringify(nextSong));
  };

  return (
    <div className="text-center mt-5">
      <div className="card player-card p-5 mx-auto" style={{ maxWidth: '600px' }}>
        <h2>Now Playing</h2>
        <div className="player-art">
          <div className="disc">
            <span></span>
          </div>
        </div>
        <h4>{song.title} - {song.artist || 'MusicStream'}</h4>
        <p className="player-status">{isPlaying ? 'Playing now' : 'Paused'} | {song.duration}</p>
        <div className="progress mt-4 bg-dark">
          <div className="progress-bar bg-light" style={{ width: isPlaying ? '65%' : '35%' }}></div>
        </div>
        <div className="d-flex justify-content-center gap-3 mt-4">
          <button className="btn btn-outline-light" onClick={() => changeSong(-1)}>Prev</button>
          <button className="btn btn-light btn-lg" onClick={() => setIsPlaying(!isPlaying)}>
            {isPlaying ? 'Pause' : 'Play'}
          </button>
          <button className="btn btn-outline-light" onClick={() => changeSong(1)}>Next</button>
        </div>
      </div>
    </div>
  );
}

export default Player;
