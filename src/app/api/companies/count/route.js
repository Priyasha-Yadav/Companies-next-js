import { dbConnect } from "../../../../../lib/mongoose.js";

import mongoose from "mongoose";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const location = searchParams.get("location");

  const query = {};
  if (location) query.location = location;

  const total = await mongoose.connection.db
    .collection("companies")
    .countDocuments(query);

  return Response.json({ total });
}