import { NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import EventSearch from "@/models/EventSearch";
import { HistoryResponse } from "@/types";

export async function GET(): Promise<NextResponse<HistoryResponse>> {
  try {
    await connectDB();

    const searches = await EventSearch.find({})
      .sort({ createdAt: -1 })
      .limit(50)
      .lean();

    const formatted = searches
      .filter(
        (s) =>
          s.proposal &&
          s.proposal.indian &&
          s.proposal.international &&
          s.proposal.indian.venueName &&
          s.proposal.international.venueName
      )
      .map((s) => ({
        _id: s._id.toString(),
        userQuery: s.userQuery,
        proposal: s.proposal,
        createdAt: s.createdAt,
      }));

    return NextResponse.json(
      { success: true, data: formatted },
      { status: 200 }
    );
  } catch (error) {
    console.error("[/api/history] Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch search history." },
      { status: 500 }
    );
  }
}