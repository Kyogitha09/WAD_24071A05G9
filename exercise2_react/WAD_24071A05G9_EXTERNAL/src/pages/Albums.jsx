function Albums() {
  const albums = [
    { id: 1, title: 'Chill Vibes', artist: 'Artist A', cover: 'cover-chill', label: 'Chill', song: 'Summer Night', duration: '3:45' },
    { id: 2, title: 'Midnight Jazz', artist: 'Artist B', cover: 'cover-jazz', label: 'Jazz', song: 'Rainy Days', duration: '4:20' },
    { id: 3, title: 'Rock Classics', artist: 'Artist C', cover: 'cover-rock', label: 'Rock', song: 'Mountain Top', duration: '2:55' },
    { id: 4, title: 'Lo-fi Beats', artist: 'Artist D', cover: 'cover-lofi', label: 'Lo-fi', song: 'Deep Ocean', duration: '5:10' },
  ];

  const addToPlaylist = (album) => {
    const savedSongs = JSON.parse(localStorage.getItem('playlist') || '[]');
    const newSong = {
      id: album.id,
      title: album.song,
      artist: album.artist,
      duration: album.duration,
      mood: album.label,
    };

    if (!savedSongs.some(song => song.id === newSong.id)) {
      localStorage.setItem('playlist', JSON.stringify([...savedSongs, newSong]));
    }

    localStorage.setItem('currentSong', JSON.stringify(newSong));
    alert(`${album.song} added to playlist`);
  };

  return (
    <div>
      <div className="page-heading">
        <h2>Explore Albums</h2>
        <p>Pick a mood and start listening.</p>
      </div>
      <div className="row g-4">
        {albums.map(album => (
          <div className="col-md-3" key={album.id}>
            <div className="card album-card h-100">
              <div className="card-body text-center">
                <div className={`cover-art ${album.cover}`}>
                  <span>{album.label}</span>
                </div>
                <h5 className="card-title">{album.title}</h5>
                <p className="card-text">{album.artist}</p>
                <button className="btn btn-primary btn-sm" onClick={() => addToPlaylist(album)}>
                  Add to Playlist
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Albums;
