import { Router } from "express";
import Enrollment from "../models/Enrollment.js";
import Student from "../models/Student.js";
import { sendEnrollmentEmails } from "../mailer.js";

const router = Router();

const FIELDS = [
  "fullName",
  "whatsapp",
  "email",
  "country",
  "city",
  "studentType",
  "teacherPreference",
  "course",
  "freeTrial",
  "preferredDays",
  "preferredTime",
  "notes",
];

// POST /api/enrollments — public, called by the Online Classes enrollment form
router.post("/", async (req, res) => {
  const body = req.body || {};
  const data = Object.fromEntries(
    FIELDS.filter((f) => body[f] !== undefined && body[f] !== "").map((f) => [f, body[f]])
  );

  if (!data.fullName || !data.whatsapp || !data.course) {
    return res
      .status(400)
      .json({ success: false, message: "Name, WhatsApp number and course are required" });
  }

  let enrollment;
  try {
    enrollment = await Enrollment.create(data);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ success: false, message: err.message });
    }
    console.error("Failed to save enrollment:", err);
    return res.status(500).json({ success: false, message: "Failed to save enrollment" });
  }

  // Students who gave an email also go into the Students list, so the admin
  // can send them Google Meet links from Meeting Management.
  if (enrollment.email) {
    try {
      await Student.findOneAndUpdate(
        { email: enrollment.email, course: enrollment.course },
        {
          fullName: enrollment.fullName,
          email: enrollment.email,
          whatsapp: enrollment.whatsapp,
          country: enrollment.country,
          city: enrollment.city,
          course: enrollment.course,
          mode: "online",
        },
        { upsert: true, setDefaultsOnInsert: true }
      );
    } catch (err) {
      console.error("Failed to add enrollment to students:", err);
    }
  }

  // The enrollment is already saved — an email failure shouldn't fail the request
  try {
    await sendEnrollmentEmails(enrollment.toObject());
  } catch (err) {
    console.error("Failed to send enrollment emails:", err);
  }

  res.status(201).json({ success: true, id: enrollment._id });
});

export default router;
