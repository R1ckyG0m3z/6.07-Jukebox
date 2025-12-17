import express from "express";
const router = express.Router();
export default router;

import { getTracks, getTrackById } from "#db/queries/tracks";

// GET all tracks
router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

// GET track by ID
router.get("/:id", async (req, res) => {
  const track = await getTrackById(req.params.id);
  if (!track)
    return res.status(404).send("Opps, there is no track with that ID.");
  res.send(track);
});
