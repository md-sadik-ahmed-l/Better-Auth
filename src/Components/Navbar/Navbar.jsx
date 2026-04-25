"use client";

import { signOut, useSession } from "@/lib/auth-client";
import { Button } from "@heroui/react";
import Link from "next/link";

const MyNavbar = () => {
  const { data, isPending } = useSession();

  if (isPending) {
    return <div>Loading....</div>;
  }
  console.log("data is comming", data);

  const user = data?.user;

  return (
    <div>
      <nav className="sticky top-0 z-40 w-full border-b border-separator bg-background/70 backdrop-blur-lg">
        <header className="flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <p className="font-bold text-3xl">ACME</p>
          </div>
          <ul className="flex items-center gap-4">
            <li>
              <Link href="#">Features</Link>
            </li>
            <li>
              <Link href="#">Pricing</Link>
            </li>
          </ul>
          <div>{
            user ? 
                <div>
                    <p>{user.name}</p>
                    <button onClick={() => signOut()}>Sign Out</button>
                </div> 

                : 

                <Link href="/auth/signin">Sign In</Link>}</div>
        </header>
      </nav>
    </div>
  );
};

export default MyNavbar;
