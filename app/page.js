
import Image from "next/image";
import Welcome from "./_components/Welcome";
import Section from "./_components/Section";

export default function Home() {
  return (
   <div>
    {/* <h2>world</h2>
    <Button>welcome</Button> */}
    <Welcome/>
    <Section/>
   </div>
  );
}
