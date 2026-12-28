import { redirect } from "next/navigation";

// Convenience alias pointing to the official /reach travel guide.
export default function TravelRedirect() {
  redirect("/reach");
}
