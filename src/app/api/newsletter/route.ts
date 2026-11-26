import { NextResponse } from "next/server";
import { z } from "zod";

export async function POST(request:Request) {
  const form=await request.formData();
  const parsed=z.object({email:z.string().email()}).safeParse(Object.fromEntries(form));
  if(!parsed.success) return NextResponse.json({ok:false,error:"Enter a valid email address."},{status:400});
  // TODO: Connect to the approved newsletter provider.
  // Environment variables: NEWSLETTER_ENDPOINT, NEWSLETTER_API_KEY
  return NextResponse.json({ok:true});
}
