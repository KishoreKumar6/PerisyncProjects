import Image from "next/image";
import Hello from "../../component/Hello";

export default function Home() {
  console.log("next js");
  return (
    <div>
      <div>App Page</div>
      <Hello />
    </div>
  );
}
