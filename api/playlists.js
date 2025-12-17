import express from "express";
const router = express.Router();
export default router;

// import playlist queries
import {
  createPlaylist,
  getPlaylistById,
  getPlaylists,
} from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { getTracksByPlaylistId } from "#db/queries/tracks";

// GET all playlists
router.get("/", async (req, res) => {
  const playlists = await getPlaylists();
  res.send(playlists);
});

// GET playlist by ID
router.get("/:id", (req, res) => {
  res.send(req.playlist);
});

// GET tracks in a specific playlist
router.get("/:id/tracks", async (req, res) => {
  const tracks = await getTracksByPlaylistId(req.playlist.id);
  res.send(tracks);
});

// Middleware to parse and validate id, then fetch playlist
router.param("id", async (req, res, next, id) => {
  const playlist = await getPlaylistById(id);
  if (!playlist) return res.status(404).send("Opps, could not find playlist.");

  req.playlist = playlist;
  next();
});

// POST new playlist
router.post("/", async (req, res) => {
  if (!req.body) return res.status(400).send("Must have request body.");

  const { name, description } = req.body;
  if (!name || !description)
    return res.status(400).send("Must have: name, description");

  const playlist = await createPlaylist(name, description);
  res.status(201).send(playlist);
});

// POST a track to a specific playlist
router.post("/:id/tracks", async (req, res) => {
  if (!req.body) return res.status(400).send("Must have request body.");

  const { trackId } = req.body;
  if (!trackId) return res.status(400).send("Must have:trackId");

  const playlistTrack = await createPlaylistTrack(req.playlist.id, trackId);
  res.status(201).send(playlistTrack);
});
