import { redirect } from "next/navigation";

// Temporary: until the Studio page is built, send visitors to the contact form
export default function Studio() {
  redirect("/#contact");
}
