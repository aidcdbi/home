import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema=z.object({
  name:z.string().trim().min(2),
  email:z.string().email(),
  organisation:z.string().trim().optional(),
  message:z.string().trim().min(10),
});

export async function POST(request:Request) {
  const form=await request.formData();
  const parsed=contactSchema.safeParse(Object.fromEntries(form));
  if(!parsed.success) return NextResponse.json({ok:false,error:"Please check the form fields."},{status:400});
  // TODO: Wire this provider-agnostic stub to your approved form provider.
  // Environment variables: CONTACT_FORM_ENDPOINT, CONTACT_FORM_API_KEY
  return NextResponse.json({ok:true});
}
