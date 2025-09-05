import { dbConnect } from "../../../../../lib/mongoose.js";
import mongoose from "mongoose";
import { ObjectId } from "mongodb";

export async function GET(req, { params }) {
  await dbConnect();
  try {
    const company = await mongoose.connection.db
      .collection("companies")
      .findOne({ _id: new ObjectId(params.id) });
    if (!company) return Response.json({ error: "Not found" }, { status: 404 });
    return Response.json(company);
  } catch {
    return Response.json({ error: "Invalid ID" }, { status: 400 });
  }
}

export async function PUT(req, { params }) {
  await dbConnect();
  const updates = await req.json();

  const result = await mongoose.connection.db
    .collection("companies")
    .updateOne({ _id: new ObjectId(params.id) }, { $set: updates });

  return Response.json({ modifiedCount: result.modifiedCount });
}

export async function DELETE(req, { params }) {
  await dbConnect();
  const result = await mongoose.connection.db
    .collection("companies")
    .deleteOne({ _id: new ObjectId(params.id) });

  return Response.json({ deletedCount: result.deletedCount });
}
