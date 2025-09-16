import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { selectAuthUser, signOut } from "@/store/auth/AuthSlice";
import { Button } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ChevronsUpDown, Settings, LogOut, Bell  } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { AppDispatch } from "@/store";

export function UserMenu() {
  const [open, setOpen] = useState(false);
  const user = useSelector(selectAuthUser);
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();

  if (!user) return null; // Hide menu if not logged in

  const menuItems = [
    {
      label: "Notifications",
      icon: <Bell size="16"/>,
      onClick: () => {
        navigate("/notifications"); 
        setOpen(false);
      },
    },
    {
      label: "Settings",
      icon: <Settings size="16"/>,
      onClick: () => {
        navigate("/settings"); 
        setOpen(false);
      },
    },
    {
      label: "Sign Out",
      icon: <LogOut size="16"/>,
      onClick: () => {
        dispatch(signOut()).unwrap()
          .then(() => navigate("/sign-in")) 
          .finally(() => setOpen(false));
      },
    },
  ];

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="flex items-center justify-between gap-2 px-3 py-1 w-[200px]">
          <div className="flex items-center gap-2">
            <Avatar className="w-6 h-6">
              <AvatarImage src="https://images.unsplash.com/photo-1593085512500-5d55148d6f0d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" />
              <AvatarFallback>
                {user.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <span>{user.username}</span>
          </div>
          <ChevronsUpDown className="w-4 h-4 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[200px] p-0 border border-card-border box-border">
        <div className="flex flex-col">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={item.onClick}
              className="flex gap-2 items-center px-4 py-2 text-left cursor-pointer  hover:bg-[#505050] rounded-sm"
            >
              {item.icon}
              <small>{item.label}</small>
            </button>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
