import mongoose from "mongoose";

// Short enrollment form for Online Quran Classes (opened from the home popup).
// Kept separate from Student because email is optional here.
const enrollmentSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    whatsapp: { type: String, required: true, trim: true },
    email: { type: String, trim: true, lowercase: true },
    country: { type: String, required: true, trim: true },
    city: { type: String, trim: true },
    studentType: {
      type: String,
      enum: ["Child", "Adult (Male)", "Adult (Female)"],
      required: true,
    },
    teacherPreference: {
      type: String,
      enum: ["Male Teacher", "Female Teacher", "No Preference"],
      default: "No Preference",
    },
    course: { type: String, required: true, trim: true },
    freeTrial: { type: Boolean, default: true },
    preferredDays: {
      type: String,
      enum: ["Weekdays (Mon - Fri)", "Weekends (Sat - Sun)", "Flexible / Any Day"],
      default: "Flexible / Any Day",
    },
    preferredTime: {
      type: String,
      enum: ["Morning", "Afternoon", "Evening", "Late Night"],
      required: true,
    },
    notes: { type: String, trim: true, maxlength: 1000 },
  },
  { timestamps: true }
);

export default mongoose.model("Enrollment", enrollmentSchema);
