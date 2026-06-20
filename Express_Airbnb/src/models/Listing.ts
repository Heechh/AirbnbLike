import mongoose, { Schema, Document } from "mongoose";

export interface IListing extends Document {
  _id: string;              // <- string au lieu de ObjectId
  name: string;
  price?: number;
  bedrooms?: number;
  country?: string;
  listing_url?: string;
  neighborhood_overview?: string;
  address?: any;
  imageUrl?: string;
}

const listingSchema = new Schema<IListing>({
  _id: String,
  name: String,
  price: Number,
  bedrooms: Number,
  country: String,
  listing_url: String,
  neighborhood_overview: String,
  address: Object,
  imageUrl: String,
}, { _id: false }); // _id est fourni par la BDD

export default mongoose.model<IListing>("Listing", listingSchema, "listingsAndReviews");
