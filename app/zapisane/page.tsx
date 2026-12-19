import { Catalog } from "../motolos";

export const metadata = { title: "Zapisane miejsca – MotoLos" };

export default function SavedPage() {
  return <Catalog savedOnly />;
}
