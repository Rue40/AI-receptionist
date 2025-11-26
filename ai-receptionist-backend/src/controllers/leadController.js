import pool from "../services/dbService.js";

/**
 * 📨 POST /api/leads
 * body: { name, email, phone, message }
 */
export const createLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    // ✅ insert lead into database
    const result = await pool.query(
      `INSERT INTO leads (name, email, phone, message, created_at)
       VALUES ($1, $2, $3, $4, NOW())
       RETURNING *`,
      [name, email, phone, message]
    );

    console.log("✅ New lead created:", result.rows[0]);
    res.status(201).json({ success: true, lead: result.rows[0] });
  } catch (err) {
    console.error("❌ createLead error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};

/**
 * 📋 GET /api/leads
 */
export const listLeads = async (req, res) => {
  try {
    // ✅ fetch leads ordered by newest first
    const result = await pool.query(
      `SELECT * FROM leads ORDER BY created_at DESC`
    );

    console.log(`📦 Leads fetched: ${result.rows.length}`);
    res.json({ success: true, leads: result.rows });
  } catch (err) {
    console.error("❌ listLeads error:", err);
    res.status(500).json({ success: false, error: "Internal server error" });
  }
};
