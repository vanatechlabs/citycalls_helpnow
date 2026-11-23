const API_BASE_URL = (process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:4000/api/v1").replace(/\/$/, "");

export interface HelpNowContactPayload {
  name: string;
  email: string;
  phone: string;
  subject?: string;
  message: string;
  page?: string;
}

// The contact page's "Send a Message" form → Admin → Enquiry Section →
// Contact Enquiry (subject and page say it came from Help Now).
export async function submitHelpNowContact(payload: HelpNowContactPayload): Promise<{ referenceNo: string }> {
  const response = await fetch(`${API_BASE_URL}/public/contact-enquiries`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  const body = (await response.json().catch(() => null)) as
    | { data?: { referenceNo: string }; message?: string; errors?: { message: string }[] }
    | null;
  if (!response.ok || !body?.data) {
    throw new Error(body?.errors?.[0]?.message || body?.message || "Could not send your message. Please try again or call us.");
  }
  return body.data;
}
