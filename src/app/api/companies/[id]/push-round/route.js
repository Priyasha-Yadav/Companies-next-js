import { dbConnect } from "../../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function PATCH(req, { params }) {
  await dbConnect();
  const { id } = params;
  const round = await req.json();

  if (!round?.round || !round?.type) {
    return Response.json({ error: "round and type are required" }, { status: 400 });
  }

  const result = await mongoose.connection.db
    .collection("companies")
    .updateOne(
      { _id: new mongoose.Types.ObjectId(id) },
      { $push: { interviewRounds: round } }
    );

  return Response.json({ modifiedCount: result.modifiedCount });
}
