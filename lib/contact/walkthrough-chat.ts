import "server-only";

const uuid = /^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

export async function notifyWalkthroughChat({id,organization,createdAt}:{
  id:string; organization:string; createdAt:string;
}) {
  if (process.env.VERCEL_ENV!=="production" || !uuid.test(id)) return;
  const webhook=URL.parse(process.env.VDDI_CHAT_WALKTHROUGH_REQUESTS_WEBHOOK??"");
  const space=process.env.VDDI_CHAT_WALKTHROUGH_REQUESTS_SPACE??"";
  const time=new Date(createdAt);
  if (!Number.isFinite(time.getTime()) || !/^[A-Za-z0-9_-]+$/.test(space) || !webhook ||
      webhook.origin!=="https://chat.googleapis.com" || webhook.pathname!=="/v1/spaces/"+space+"/messages" ||
      webhook.username || webhook.password || webhook.hash || [...webhook.searchParams].length!==2 ||
      !webhook.searchParams.get("key") || !webhook.searchParams.get("token")) return;
  const safeName=organization.replace(/[^\p{L}\p{N} .&()/,'-]/gu," ").replace(/\s+/g," ").trim().slice(0,100);
  const date=new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"America/Los_Angeles"}).format(time);
  const reviewUrl = process.env.VDDI_INQUIRY_ADMIN_LINKS === "enabled" && process.env.VDDI_INQUIRY_LOOKUP_KEY
    ? "https://vaeroex-drug-discovery.vercel.app/workspace/owner-console/inquiries/"+id
    : "https://www.vaeroex.com/app/admin/support-requests?request="+id;
  webhook.searchParams.set("messageReplyOption","REPLY_MESSAGE_FALLBACK_TO_NEW_THREAD");
  try {
    const response=await fetch(webhook,{
      method:"POST",headers:{"Content-Type":"application/json"},redirect:"error",signal:AbortSignal.timeout(6000),
      body:JSON.stringify({thread:{threadKey:id},text:[
        "Drug Discovery walkthrough requested",safeName||"Organization not provided", date+" Pacific",
        reviewUrl,
      ].join("\n")}),
    });
    if (!response.ok) console.warn("walkthrough_chat_delivery_failed",{requestId:id,status:response.status});
  } catch { console.warn("walkthrough_chat_delivery_unconfirmed",{requestId:id}); }
}
