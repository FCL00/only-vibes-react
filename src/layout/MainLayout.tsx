import { Outlet } from "react-router";
import Navbar from "@/components/ui/navbar";
import { Toaster } from "@/components/ui/sonner";
import { Separator } from "@/components/ui/separator";

export default function MainLayout() {
  

  return (
    <>
      <Navbar />
      <Toaster />
      <main className="main__container">
        <aside className="left__sidebar">
          <h1>Topics</h1>
          <Separator />
          <ul className="left__sidebar__links">
            <li><a href="#" className="hover:underline">Technology</a></li>
            <li><a href="#" className="hover:underline">Design</a></li>
            <li><a href="#" className="hover:underline">Science</a></li>
            <li><a href="#" className="hover:underline">Health</a></li>
            <li><a href="#" className="hover:underline">Travel</a></li>
          </ul>
          <Separator />
          <h1>Communities</h1>
          <Separator />
          <ul className="right__sidebar__links">
            <li><a href="#" className="hover:underline">Frontend Devs</a></li>
            <li><a href="#" className="hover:underline">UX Designers</a></li>
            <li><a href="#" className="hover:underline">AI Enthusiasts</a></li>
            <li><a href="#" className="hover:underline">Writers Club</a></li>
            <li><a href="#" className="hover:underline">Travel Bloggers</a></li>
          </ul>
        </aside>
        <section className="main__content">
          <Outlet />
        </section>
        <aside className="right__sidebar">
          <h1>Friends</h1>
          <ul className="right__sidebar__links">
            <li><a href="#" className="hover:underline">Frontend Devs</a></li>
            <li><a href="#" className="hover:underline">UX Designers</a></li>
            <li><a href="#" className="hover:underline">AI Enthusiasts</a></li>
            <li><a href="#" className="hover:underline">Writers Club</a></li>
            <li><a href="#" className="hover:underline">Travel Bloggers</a></li>
          </ul>
        </aside>
      </main>
    </>
  );
}
