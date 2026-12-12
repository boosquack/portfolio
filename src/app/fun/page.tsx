import { redirect } from "next/navigation";

/** The page was renamed to Playground; old links keep working. */
export default function FunPage() {
  redirect("/playground");
}
