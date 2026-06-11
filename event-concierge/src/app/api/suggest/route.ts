import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/mongodb";
import { generateVenueProposal } from "@/lib/gemini";
import EventSearch from "@/models/EventSearch";
import { ApiResponse } from "@/types";

export async function POST(request: NextRequest): Promise<NextResponse<ApiResponse>> {
    try {
        const body = await request.json();
        const { query } = body;

        if (!query || typeof query !== "string" || query.trim().length === 0) {
            return NextResponse.json(
                { success: false, error: "Please provide a valid event description." },
                { status: 400 }
            );
        }

        const trimmedQuery = query.trim();

        if (trimmedQuery.length < 10) {
            return NextResponse.json(
                { success: false, error: "Please describe your event in more detail (at least 10 characters)." },
                { status: 400 }
            );
        }

        const proposal = await generateVenueProposal(trimmedQuery);

        await connectDB();

        const eventSearch = await EventSearch.create({
            userQuery: trimmedQuery,
            proposal,
        });

        return NextResponse.json(
            {
                success: true,
                data: {
                    _id: eventSearch._id.toString(),
                    userQuery: eventSearch.userQuery,
                    proposal: eventSearch.proposal,
                    createdAt: eventSearch.createdAt,
                },
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("[/api/suggest] Error:", error);

        const errorMessage =
            error instanceof Error ? error.message : "An unexpected error occurred.";

        if (errorMessage.includes("quota") || errorMessage.includes("429")) {
            return NextResponse.json(
                { success: false, error: "AI service is temporarily busy. Please try again in a moment." },
                { status: 429 }
            );
        }

        // TEMP: return real error message so we can debug
        return NextResponse.json(
            { success: false, error: errorMessage },
            { status: 500 }
        );
    }
}