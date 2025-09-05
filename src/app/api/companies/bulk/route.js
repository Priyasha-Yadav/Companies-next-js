import { dbConnect } from "../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function POST(req) {
  await dbConnect();
  const companies = await req.json();

  if (!Array.isArray(companies)) {
    return Response.json({ error: "Expected array" }, { status: 400 });
  }

  const result = await mongoose.connection.db
    .collection("companies")
    .insertMany(companies);

  return Response.json({ insertedCount: result.insertedCount });
}
