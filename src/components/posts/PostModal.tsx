import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "../ui/button";
import { Pen } from "lucide-react";
import PostForm from "./PostForm";
import { useState } from "react";
export default function PostModal() {

  const [isOpen, setIsOpen ] = useState(false)

  return (
    <>
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogTrigger asChild>
          <Button>
            <Pen />
            <span>Create Post</span>
          </Button>
        </DialogTrigger>
        <DialogContent className="border border-card-border">
          <DialogHeader>
            <DialogTitle>Create Post</DialogTitle>
            <DialogDescription>
                Please make sure your post follows the community guidelines 🙂
            </DialogDescription>
          </DialogHeader>
          <PostForm onSuccess={ () => setIsOpen(false)}/>
        </DialogContent>
      </Dialog>
    </>
  );
}
