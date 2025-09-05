import { dbConnect } from "../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const limit = parseInt(searchParams.get("limit")) || 0;
  const page = parseInt(searchParams.get("page")) || 1;

  const companies = await mongoose.connection.db
    .collection("companies")
    .find({})
    .skip((page - 1) * limit)
    .limit(limit)
    .toArray();

  return Response.json(companies);
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();

  if (!body.name || !body.location) {
    return Response.json({ error: "name and location required" }, { status: 400 });
  }

  const result = await mongoose.connection.db
    .collection("companies")
    .insertOne(body);

  return Response.json({ insertedId: result.insertedId });
}
