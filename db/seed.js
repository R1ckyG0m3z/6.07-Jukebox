import db from "#db/client";
import { faker } from "@faker-js/faker";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // Create 15-20 playlists with random names and descriptions
  const playlists = [];
  const playlistCount = faker.number.int({ min: 15, max: 20 });

  for (let i = 0; i < playlistCount; i++) {
    const playlist = await createPlaylist(
      faker.music.songName(),
      faker.lorem.sentences(2)
    );
    playlists.push(playlist);
  }

  // Create 40-60 tracks with random names and durations
  const tracks = [];
  const trackCount = faker.number.int({ min: 40, max: 60 });

  for (let i = 0; i < trackCount; i++) {
    const track = await createTrack(
      faker.music.songName(),
      faker.number.int({ min: 120000, max: 480000 })
    );
    tracks.push(track);
  }

  // Randomly associate 3-8 tracks per playlist
  for (const playlist of playlists) {
    const tracksPerPlaylist = faker.number.int({ min: 3, max: 8 });
    const selectedTracks = faker.helpers
      .shuffle(tracks)
      .slice(0, tracksPerPlaylist);

    for (const track of selectedTracks) {
      try {
        await createPlaylistTrack(playlist.id, track.id);
      } catch (err) {}
    }
  }
}

// Helper functions to create playlists, tracks, and associations
async function createPlaylist(name, description) {
  const sql = `INSERT INTO playlists (name, description) VALUES ($1, $2) RETURNING *`;
  const {
    rows: [playlist],
  } = await db.query(sql, [name, description]);
  return playlist;
}

//Function to create a new track
async function createTrack(name, duration_ms) {
  const sql = `INSERT INTO tracks (name, duration_ms) VALUES ($1, $2) RETURNING *`;
  const {
    rows: [track],
  } = await db.query(sql, [name, duration_ms]);
  return track;
}

//Function to create a new playlist_track association
async function createPlaylistTrack(playlistId, trackId) {
  const sql = `INSERT INTO playlists_tracks (playlist_id, track_id) VALUES ($1, $2) RETURNING *`;
  const {
    rows: [link],
  } = await db.query(sql, [playlistId, trackId]);
  return link;
}
