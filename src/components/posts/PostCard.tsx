import React from "react";
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "../ui/button";
import { ArrowBigUp, ArrowBigDown, Bookmark, MessageSquareText, MessageSquareWarning, Share2 } from "lucide-react";
import { AspectRatio } from "../ui/aspect-ratio";
import { Link } from "react-router";

interface PostCardProps {
  slug?: string;
  title?: string;
  image?: string;
  author?: string;
  description?: string;
  action?: string | React.ReactNode;
  footer?: string | React.ReactNode;
  children?: React.ReactNode;
}

export default function PostCard({ title, author, slug, image, action, description, footer, children }: PostCardProps) {
  return (
    <>
      <Card className="border border-card-border shadow-sm">
        <CardHeader>
          <Link to={`/post/${slug}`}>{title && <CardTitle className="text-2xl">{title}</CardTitle>}</Link>
          <Link to={`/user/${author}`}>
            <small>@{author}</small>
          </Link>
          {description && <CardDescription>{description}</CardDescription>}
          {action && <CardAction>{action}</CardAction>}
        </CardHeader>
        {children && (
          <CardContent>
            <Link to={`/post/${slug}`} className="cursor-pointer">
              {image && (
                <AspectRatio ratio={16 / 9}>
                  <img src={image} alt="post card image" className="h-full w-full object-cover rounded-lg" />
                </AspectRatio>
              )}
              <div className="mt-4">{children}</div>
            </Link>
            <div className="flex gap-2 mt-4">
              <Button variant="outline">
                <ArrowBigUp />
                <small>200</small>
              </Button>
              <Button variant="outline">
                <ArrowBigDown />
                <small>36</small>
              </Button>
              <Button variant="outline">
                <MessageSquareText />
              </Button>
              <Button variant="outline">
                <Share2 />
              </Button>
              <Button variant="outline">
                <Bookmark />
              </Button>
              <Button variant="outline">
                <MessageSquareWarning/>
              </Button>
            </div>
          </CardContent>
        )}
        {footer && <CardFooter>{footer}</CardFooter>}
      </Card>
    </>
  );
}
