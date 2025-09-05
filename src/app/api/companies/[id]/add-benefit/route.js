import { dbConnect } from "../../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function PATCH(req, { params }) {
  await dbConnect();
  const { id } = params;
  const { benefit } = await req.json();

  if (!benefit) {
    return Response.json({ error: "Benefit is required" }, { status: 400 });
  }

  const result = await mongoose.connection.db
    .collection("companies")
    .updateOne(
      { _id: new mongoose.Types.ObjectId(id) },
      { $addToSet: { benefits: benefit } } 
    );

  return Response.json({ modifiedCount: result.modifiedCount });
}
