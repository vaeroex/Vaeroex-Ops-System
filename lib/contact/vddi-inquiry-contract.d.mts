export const inquiryUuid: RegExp;
export const inquiryPath: string;
export const inquiryCategories: readonly string[];
export function inquiryRequest(id:string,secret:string|undefined,now?:number):
  {url:string;headers:Record<string,string>} | null;
export function verifyInquiryRequest(id:string,secret:string|undefined,headers:Headers,now?:number): boolean;
