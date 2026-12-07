import "server-only";

import mongoose, { type Model, Schema } from "mongoose";

export interface EventDocument {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

type EventModel = Model<EventDocument>;

function slugify(value: string): string {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function normalizeTime(value: string): string {
  const time = value.trim();
  const twelveHourTime = /^(\d{1,2}):([0-5]\d)\s*(AM|PM)$/i.exec(time);

  if (twelveHourTime) {
    const rawHour = Number(twelveHourTime[1]);
    if (rawHour < 1 || rawHour > 12) {
      throw new Error("Event time must be a valid 12-hour or 24-hour time.");
    }

    const suffix = twelveHourTime[3].toUpperCase();
    const hour = (rawHour % 12) + (suffix === "PM" ? 12 : 0);
    return `${String(hour).padStart(2, "0")}:${twelveHourTime[2]}`;
  }

  const twentyFourHourTime = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(time);
  if (twentyFourHourTime) {
    return `${twentyFourHourTime[1].padStart(2, "0")}:${twentyFourHourTime[2]}`;
  }

  throw new Error("Event time must be a valid 12-hour or 24-hour time.");
}

const eventSchema = new Schema<EventDocument, EventModel>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, trim: true, default: "" },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true, trim: true },
    time: { type: String, required: true, trim: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: {
      type: [String],
      required: true,
      default: undefined,
      validate: {
        validator: (items: string[]) =>
          items.length > 0 && items.every((item) => item.trim().length > 0),
        message: "Agenda must contain at least one non-empty item.",
      },
    },
    organizer: { type: String, required: true, trim: true },
    tags: {
      type: [String],
      required: true,
      default: undefined,
      validate: {
        validator: (items: string[]) =>
          items.length > 0 && items.every((item) => item.trim().length > 0),
        message: "Tags must contain at least one non-empty item.",
      },
    },
  },
  { timestamps: true },
);

eventSchema.index({ slug: 1 }, { unique: true });

eventSchema.pre("save", function () {
  const requiredTextFields = [
    this.title,
    this.description,
    this.overview,
    this.image,
    this.venue,
    this.location,
    this.date,
    this.time,
    this.mode,
    this.audience,
    this.organizer,
  ];

  if (requiredTextFields.some((value) => !value?.trim())) {
    throw new Error("All required event fields must be non-empty.");
  }
  if (!this.agenda?.length || !this.tags?.length) {
    throw new Error("Event agenda and tags must each contain an item.");
  }

  // Regenerate the URL slug only when its source title changes.
  if (this.isModified("title")) {
    const slug = slugify(this.title);
    if (!slug) {
      throw new Error("Event title must contain characters for a valid slug.");
    }
    this.slug = slug;
  }

  // Store calendar dates as ISO strings and times uniformly as HH:mm.
  const parsedDate = new Date(this.date);
  if (Number.isNaN(parsedDate.getTime())) {
    throw new Error("Event date must be a valid date.");
  }
  this.date = parsedDate.toISOString();
  this.time = normalizeTime(this.time);
});

export const Event =
  (mongoose.models.Event as EventModel | undefined) ??
  mongoose.model<EventDocument, EventModel>("Event", eventSchema);