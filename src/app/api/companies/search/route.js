import { dbConnect } from "../../../../../lib/mongoose.js";
import mongoose from "mongoose";

export async function GET(req) {
  await dbConnect();
  const { searchParams } = new URL(req.url);
  const city = searchParams.get("city");
  const minBase = parseInt(searchParams.get("minBase")) || 0;
  const skill = searchParams.get("skill");

  const query = {};
  if (city) query.location = city;
  if (minBase) query["salaryBand.base"] = { $gte: minBase };
  if (skill) query["hiringCriteria.skills"] = skill;

  const companies = await mongoose.connection.db
    .collection("companies")
    .find(query)
    .toArray();

  return Response.json(companies);
}
