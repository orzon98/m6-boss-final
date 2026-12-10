import {getVia} from "../lib/vias"

export const metadata = {title: "Inicio"}

export default function Home() {
  console.log(getVia("canal-moreno"));
  return (
    <p>prueba</p>
  );
}
