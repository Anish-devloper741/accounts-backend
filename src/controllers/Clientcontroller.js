const Client = require("../models/Clientmodel"); // capital C matches filename

// POST /api/clients
const addClient = async (req, res) => {
  try {
    const { clientName, phone, isActive, isPurchase, isSale, morning, evening, rate } = req.body;

    if (!clientName || !clientName.trim()) {
      return res.status(400).json({ message: "Client name is required" });
    }
    if (!isPurchase && !isSale) {
      return res.status(400).json({ message: "Select at least one account type (Purchase or Sale)" });
    }

    const client = await Client.create({
      userId:     req.userId,
      clientName: clientName.trim(),
      phone:      phone ? phone.trim() : "",
      isActive:   isActive !== undefined ? isActive : true,
      isPurchase: isPurchase || false,
      isSale:     isSale     || false,
      morning:    morning    || { enabled: false, quantity: 0 },
      evening:    evening    || { enabled: false, quantity: 0 },
      rate:       parseFloat(rate) || 0,
    });

    res.status(201).json({ message: "Client added successfully", client });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// GET /api/clients
const getClients = async (req, res) => {
  try {
    const filter = { userId: req.userId };
    if (req.query.type === "purchase") filter.isPurchase = true;
    else if (req.query.type === "sale") filter.isSale    = true;

    const clients = await Client.find(filter).sort({ createdAt: -1 });
    res.json({ clients });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// PUT /api/clients/:id
const updateClient = async (req, res) => {
  try {
    const updated = await Client.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ message: "Client not found" });
    res.json({ message: "Client updated", client: updated });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

// DELETE /api/clients/:id
const deleteClient = async (req, res) => {
  try {
    const deleted = await Client.findOneAndDelete({ _id: req.params.id, userId: req.userId });
    if (!deleted) return res.status(404).json({ message: "Client not found" });
    res.json({ message: "Client deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

module.exports = { addClient, getClients, updateClient, deleteClient }; 