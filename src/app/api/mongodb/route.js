import { dbConnect } from "../../../../lib/mongoose.js";

export async function GET() {
  try {
    await dbConnect();
    return Response.json({ message: "Database connection successful" });
  } catch (e) {
    return Response.json(
      { message: "Database connection failed", error: e.message },
      { status: 500 }
    );
  }
}
