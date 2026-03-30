import HelloWorld from "./components/HelloWorld";

export default async function Home() {
  const response = await fetch("http://localhost:3000/api");
  const data = await response.json();

  return (
    <main className="flex flex-col items-center justify-center h-screen">
      <HelloWorld message={data.message} />
    </main>
  );
}
