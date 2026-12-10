import { permanentRedirect } from "next/navigation";
import { companyData } from "@/data/companyData";

/** Old /products URL: permanent (308) redirect so search engines move it to the collection page. */
export default function ProductsRedirectPage() {
  permanentRedirect(companyData.routes.collection);
}
