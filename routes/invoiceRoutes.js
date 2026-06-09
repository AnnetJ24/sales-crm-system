const express = require("express");
const router = express.Router();

const {
  createInvoice,
  getInvoices,
  getInvoiceById,
  updateInvoice,
  updateInvoiceStatus
} = require("../controllers/invoiceController");

const { protect } = require("../middleware/authMiddleware");


// CREATE INVOICE
router.post("/", protect, createInvoice);

// GET ALL INVOICES
router.get("/", protect, getInvoices);

// GET SINGLE INVOICE
router.get("/:id", protect, getInvoiceById);

// UPDATE INVOICE
router.put("/:id", protect, updateInvoice);

// UPDATE INVOICE STATUS
router.patch("/:id/status", protect, updateInvoiceStatus);

module.exports = router;