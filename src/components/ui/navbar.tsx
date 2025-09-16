import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { Button } from "./button";
import { Input } from "./input";
import { selectAuth } from "@/store/auth/AuthSlice";
import { useSelector } from "react-redux";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "./command";
import { UserMenu } from "./user-menu";
import PostModal from "../posts/PostModal";


export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, status } = useSelector(selectAuth);
  const navigate = useNavigate();
  return (
    <>
      <nav className="navbar">
        <div className="navbar__container">
          <Link className="navbar__brand" to="/">
            OnlyVibes
          </Link>
          <div className="navbar-controls flex gap-2">
            <div onClick={() => setOpen(true)} className="cursor-pointer">
              <Input readOnly placeholder="Search for topics..." />
            </div>
            {/* { user && <Button onClick={ () => navigate("/create-post")}><Pen/> Create Post</Button>} */}
            { user && <PostModal /> }
            {user ? (
              <UserMenu />
            ) : (
              <Button variant="outline" className="navbar__cta" onClick={() => navigate("/sign-in")}>
                {status === "pending" ? "Loading..." : "Sign in"}
              </Button>
            )}
          </div>
        </div>
        <CommandDialog open={open} onOpenChange={setOpen} className="border-2 border-card-border">
          <Command>
            <CommandInput placeholder="Type a topic..." />
            <CommandList>
              <CommandEmpty>No results found.</CommandEmpty>
              <CommandGroup heading="Suggestions">
                <CommandItem>React</CommandItem>
                <CommandItem>Next.js</CommandItem>
                <CommandItem>TailwindCSS</CommandItem>
              </CommandGroup>
            </CommandList>
          </Command>
        </CommandDialog>
      </nav>
    </>
  );
}
