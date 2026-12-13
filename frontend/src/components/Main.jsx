import { Link } from "react-router-dom";

export function Main() {


  return (
    <>
      <main className="min-h-screen flex items-center justify-center bg-cyan-950 p-4">
        <div className="mt-15 w-1/4 m-auto flex justify-between items-center">
          <Link
            className="bg-green-800 px-2 py-3 text-white font-bold rounded-sm hover:bg-green-900 active:bg-green-950"
            to={"/login"}
          >Login</Link>
          <Link
            className="bg-green-800 px-2 py-3 text-white font-bold rounded-sm hover:bg-green-900 active:bg-green-950"
            to={"/register"}
          >Register</Link>
        </div>
      </main>
    </>
  )
}
