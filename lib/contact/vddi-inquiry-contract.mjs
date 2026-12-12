import {createHmac,timingSafeEqual} from "node:crypto";

export const inquiryUuid = /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/;
export const inquiryPath = "/api/internal/vddi-inquiry";
export const inquiryCategories = Object.freeze([
  "Drug Discovery walkthrough", "Drug Discovery enterprise sales", "Drug Discovery lab sales",
]);
const siteOrigin = "https://www.vaeroex.com";

function secretKey(secret) {
  return typeof secret==="string" && /^[A-Za-z0-9_-]{43}$/.test(secret) ? Buffer.from(secret,"base64url") : null;
}

function signature(key,id,timestamp) {
  return createHmac("sha256",key).update(`vddi.inquiry.get.v1\n${id}\n${timestamp}`).digest();
}

export function inquiryRequest(id,secret,now=Date.now()) {
  const key = secretKey(secret);
  if (!key || !inquiryUuid.test(id)) return null;
  const at = String(Math.floor(now/1000));
  return {
    url:siteOrigin+inquiryPath+"/"+id,
    headers:{"x-vddi-inquiry-at":at,"x-vddi-inquiry-signature":signature(key,id,at).toString("hex")},
  };
}

export function verifyInquiryRequest(id,secret,headers,now=Date.now()) {
  const key = secretKey(secret);
  const at = headers.get("x-vddi-inquiry-at") ?? "";
  const hash = headers.get("x-vddi-inquiry-signature") ?? "";
  if (!key || !inquiryUuid.test(id) || !/^\d{10}$/.test(at) || !/^[a-f0-9]{64}$/.test(hash) ||
    Math.abs(Math.floor(now/1000)-Number(at))>45) return false;
  return timingSafeEqual(signature(key,id,at),Buffer.from(hash,"hex"));
}
