import "server-only";

import mongoose, { type Model, Schema, Types } from "mongoose";
import { Event } from "./event.model";

export interface BookingDocument {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

type BookingModel = Model<BookingDocument>;

const bookingSchema = new Schema<BookingDocument, BookingModel>(
  {
    eventId: {
      type: Schema.Types.ObjectId,
      ref: "Event",
      required: true,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      validate: {
        validator: (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        message: "Booking email must be a valid email address.",
      },
    },
  },
  { timestamps: true },
);

bookingSchema.index({ eventId: 1 });

bookingSchema.pre("save", async function () {
  // Keep the reference valid when a booking is saved, not just when it is created.
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Cannot create a booking for an event that does not exist.");
  }
});

export const Booking =
  (mongoose.models.Booking as BookingModel | undefined) ??
  mongoose.model<BookingDocument, BookingModel>("Booking", bookingSchema);