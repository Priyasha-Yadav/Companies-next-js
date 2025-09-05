import { dbConnect } from "../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q");
  const skill = searchParams.get("skill");

  let query = {};

  if (q) {
    query.name = { $regex: q, $options: "i" }; 
  }

  if (skill) {
    query["hiringCriteria.skills"] = { $regex: skill, $options: "i" };
  }

  const companies = await mongoose.connection.db
    .collection("companies")
    .find(query)
    .toArray();

  return Response.json(companies);
}
