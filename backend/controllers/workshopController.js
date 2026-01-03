export const getWorkshopById = async (req, res) => {
  const workshop = await Workshop.findById(req.params.id);
  res.json(workshop);
};

export const updateWorkshop = async (req, res) => {
  const updated = await Workshop.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(updated);
};
