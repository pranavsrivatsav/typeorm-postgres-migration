import { Router, Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { Place } from "../entity/Place";

const router = Router();

const repo = () => AppDataSource.getRepository(Place);

// GET /places
router.get("/", async (_req: Request, res: Response) => {
  const places = await repo().find();
  res.json(places);
});

// GET /places/:id
router.get("/:id", async (req: Request, res: Response) => {
  const place = await repo().findOneBy({ id: Number(req.params.id) });
  if (!place) return res.status(404).json({ message: "Not found" });
  res.json(place);
});

// POST /places
router.post("/", async (req: Request, res: Response) => {
  const { name, lat, lon } = req.body;
  const loc = `(${lon},${lat})`;
  const place = repo().create({ name, lat, lon, loc });
  await repo().save(place);
  res.status(201).json(place);
});

// PATCH /places/:id
router.patch("/:id", async (req: Request, res: Response) => {
  const place = await repo().findOneBy({ id: Number(req.params.id) });
  if (!place) return res.status(404).json({ message: "Not found" });
  Object.assign(place, req.body);
  await repo().save(place);
  res.json(place);
});

// DELETE /places/:id
router.delete("/:id", async (req: Request, res: Response) => {
  const place = await repo().findOneBy({ id: Number(req.params.id) });
  if (!place) return res.status(404).json({ message: "Not found" });
  await repo().remove(place);
  res.status(204).send();
});

export default router;
