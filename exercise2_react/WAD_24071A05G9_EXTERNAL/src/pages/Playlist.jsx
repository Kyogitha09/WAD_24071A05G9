import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Playlist() {
  const defaultSongs = [
    { id: 1, title: 'Summer Night', duration: '3:45', mood: 'Warm pop' },
    { id: 2, title: 'Rainy Days', duration: '4:20', mood: 'Soft jazz' },
    { id: 3, title: 'Mountain Top', duration: '2:55', mood: 'Indie rock' },
    { id: 4, title: 'Deep Ocean', duration: '5:10', mood: 'Ambient' },
  ];
  const [songs, setSongs] = useState(() => {
    const savedSongs = JSON.parse(localStorage.getItem('playlist') || '[]');
    return savedSongs.length ? savedSongs : defaultSongs;
  });
  const navigate = useNavigate();

  const playSong = (song) => {
    localStorage.setItem('currentSong', JSON.stringify(song));
    navigate('/player');
  };

  const resetPlaylist = () => {
    localStorage.setItem('playlist', JSON.stringify(defaultSongs));
    setSongs(defaultSongs);
  };

  return (
    <div>
      <div className="playlist-hero">
        <div className="playlist-cover">
          <span>Playlist</span>
        </div>
        <div>
          <h2>My Playlist</h2>
          <p>Four hand-picked tracks for your session.</p>
          <button className="btn btn-primary btn-sm" onClick={resetPlaylist}>Reset Playlist</button>
        </div>
      </div>
      <ul className="list-group playlist-list">
        {songs.map(song => (
          <li key={song.id} className="list-group-item playlist-item d-flex justify-content-between align-items-center">
            <div>
              <strong>{song.title}</strong>
              <small>{song.mood}</small>
            </div>
            <div className="playlist-actions">
              <span className="song-duration">{song.duration}</span>
              <button className="btn btn-light btn-sm" onClick={() => playSong(song)}>Play</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Playlist;
