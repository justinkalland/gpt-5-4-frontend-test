import { NextResponse } from "next/server";

type InquiryPayload = {
  destinationInterest?: string;
  travelDates?: string;
  guestCount?: string;
  email?: string;
  notes?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  let payload: InquiryPayload;

  try {
    payload = (await request.json()) as InquiryPayload;
  } catch {
    return NextResponse.json(
      { message: "We could not read that inquiry. Please try again." },
      { status: 400 },
    );
  }

  const destinationInterest = payload.destinationInterest?.trim() ?? "";
  const travelDates = payload.travelDates?.trim() ?? "";
  const guestCount = payload.guestCount?.trim() ?? "";
  const email = payload.email?.trim() ?? "";
  const notes = payload.notes?.trim() ?? "";

  if (!destinationInterest || !travelDates || !guestCount || !email) {
    return NextResponse.json(
      { message: "Please complete the destination, dates, guest count, and email fields." },
      { status: 400 },
    );
  }

  if (!emailPattern.test(email)) {
    return NextResponse.json(
      { message: "Please provide a valid email address." },
      { status: 400 },
    );
  }

  if (notes.length > 1600) {
    return NextResponse.json(
      { message: "Please keep notes under 1,600 characters." },
      { status: 400 },
    );
  }

  console.info(
    "[Aurelia inquiry]",
    JSON.stringify(
      {
        destinationInterest,
        travelDates,
        guestCount,
        email,
        notes,
        submittedAt: new Date().toISOString(),
      },
      null,
      2,
    ),
  );

  return NextResponse.json({
    message:
      "Thank you. An Aurelia planning editor will review your brief and follow up shortly.",
  });
}
