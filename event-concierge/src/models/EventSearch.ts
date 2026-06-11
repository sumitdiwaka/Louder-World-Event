import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEventSearch extends Document {
  userQuery: string;
  proposal: {
    indian: {
      venueName: string;
      location: string;
      estimatedCost: string;
      whyItFits: string;
    };
    international: {
      venueName: string;
      location: string;
      estimatedCost: string;
      whyItFits: string;
    };
  };
  createdAt: Date;
}

const VenueOptionSchema = new Schema(
  {
    venueName: { type: String, required: true },
    location: { type: String, required: true },
    estimatedCost: { type: String, required: true },
    whyItFits: { type: String, required: true },
  },
  { _id: false }
);

const EventSearchSchema = new Schema<IEventSearch>(
  {
    userQuery: { type: String, required: true, trim: true, maxlength: 1000 },
    proposal: {
      indian: { type: VenueOptionSchema, required: true },
      international: { type: VenueOptionSchema, required: true },
    },
  },
  { timestamps: true }
);

const EventSearch: Model<IEventSearch> =
  mongoose.models.EventSearch ||
  mongoose.model<IEventSearch>("EventSearch", EventSearchSchema);

export default EventSearch;