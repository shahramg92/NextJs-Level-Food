import Image from "next/image";

export const Header = () => {
  return (
    <>
      <Image src="/icon.png" alt="A server surrounded by magic sparkles." width={200} height={200} />
      <h1>Welcome to the NextJS Course App</h1>
    </>
  );
}