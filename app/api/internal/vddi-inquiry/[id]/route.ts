import {createSupabaseAdminClient} from "@/lib/supabase/admin";
import {inquiryCategories,verifyInquiryRequest} from "@/lib/contact/vddi-inquiry-contract.mjs";

const headers = {"Cache-Control":"private, no-store", "X-Robots-Tag":"noindex, nofollow"};

export async function GET(request:Request,{params}:{params:Promise<{id:string}>}) {
  const {id} = await params;
  if (!verifyInquiryRequest(id,process.env.VDDI_INQUIRY_LOOKUP_KEY,request.headers))
    return new Response(null,{status:404,headers});

  const admin = createSupabaseAdminClient();
  if (!admin) return new Response(null,{status:503,headers});
  const {data,error} = await admin.from("support_requests")
    .select("id,name,email,issue_type,created_at,status,message")
    .eq("id",id)
    .in("issue_type",inquiryCategories)
    .not("notification_status","is",null)
    .is("deleted_at",null)
    .maybeSingle();
  if (error) return new Response(null,{status:503,headers});
  if (!data) return new Response(null,{status:404,headers});

  return Response.json({
    id:data.id,name:data.name,email:data.email,category:data.issue_type,
    created_at:data.created_at,status:data.status,message:data.message,
  },{headers});
}
