import type { Metadata } from "next";
import { Plan } from "./Plan";

export const metadata: Metadata = {
  title: "1 to 100",
  description: "A saanp-seedhi board with a hundred moves, from 1.19 lakh to 10 lakh.",
};

export default function Page() {
  return <Plan />;
}
