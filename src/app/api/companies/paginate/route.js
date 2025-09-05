import { dbConnect } from "../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const page = parseInt(searchParams.get("page")) || 1;
  const limit = parseInt(searchParams.get("limit")) || 10;

  const companies = await mongoose.connection.db
    .collection("companies")
    .find({})
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  return Response.json(companies);
}
