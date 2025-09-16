import type { RouteObject } from "react-router";
import MainLayout from "@/layout/MainLayout";
import HomePage from "@/pages/HomePage";
import SigninPage from "@/pages/SigninPage";
import SignupPage from "@/pages/SignupPage";
import CreatePost from "@/pages/Post/CreatePost";
import ProctectedRoute from "./ProctectedRoute";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/sign-in", element: <SigninPage /> },
      { path: "/sign-up", element: <SignupPage /> },
      {
        path: "/create-post",
        element: (
          <ProctectedRoute>
            <CreatePost />
          </ProctectedRoute>
        ),
      },
    ],
  },
];
