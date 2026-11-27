import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabase } from "@/lib/supabase";

const schema=z.object({
 name:z.string().trim().min(2).max(100), email:z.string().email().max(254),
 phone:z.string().trim().min(7).max(25), destination:z.string().max(100).optional(),
 travel_date:z.string().min(10).max(10), travelers:z.coerce.number().int().min(1).max(50),
 budget:z.string().max(50).optional(), type:z.string().max(60).optional(),
 notes:z.string().max(2000).optional(), package_name:z.string().max(120).optional()
});
export async function POST(req:Request){
 try {
  const parsed=schema.safeParse(await req.json());
  if(!parsed.success) return NextResponse.json({error:"Please check the form fields and try again."},{status:400});
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    return NextResponse.json({error:"Enquiry service is not configured yet. Please contact the agency by WhatsApp."},{status:503});
  const db=getSupabase();
  const {error}=await db.from("enquiries").insert({...parsed.data,status:"new"});
  if(error) return NextResponse.json({error:"We could not save your enquiry. Please try again or contact us."},{status:500});
  return NextResponse.json({ok:true},{status:201});
 } catch { return NextResponse.json({error:"Invalid request."},{status:400}); }
}
