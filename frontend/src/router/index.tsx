
import DashboardLayout from "@/components/Layout/DashboardLayout";
import FontLayout from "@/components/Layout/FontLayout";
import LoginPage from "@/pages/auth/login";
import ResetPassword from "@/pages/auth/ResetPassword";
import SendOtp from "@/pages/auth/SendOtp";
import SignUpPage from "@/pages/auth/SignUp";
import verifyOtp from "@/pages/auth/verifyOtp";
import CreateBlog from "@/pages/blogs/createBlog";
import EditBlog from "@/pages/blogs/editBlog";
import AllCategories from "@/pages/Categories/allCategories";
import CreateCategory from "@/pages/Categories/create.category";
import EditCategory from "@/pages/Categories/Edit.category";
import ContactPage from "@/pages/Contact/Contact";
import HomePage from "@/pages/home";
import MainPage from "@/pages/home/Main";
import IndexBlog from "@/pages/single-blog/indexBlog";
import { WithAuth } from "@/utils/withAuth";
import { createBrowserRouter } from "react-router";


const router = createBrowserRouter([
    {
        path: "/",
        Component: FontLayout,
        children: [
            {
                path: "/",
                Component: HomePage,
            },
            {
                path: "/blog",
                Component: MainPage,
            },
            {
                path: "/single-blog/:slug",
                Component: IndexBlog,
            },
            {
                path: "/contact",
                Component: ContactPage
            },
            {
                path: "/login",
                Component: LoginPage,
            },
            {
                path: "/sign-up",
                Component: SignUpPage,
            },
            {
                path: "/send-otp",
                Component: SendOtp,
            },
            {
                path: "/verify-otp",
                Component: verifyOtp,
            },
            {
                path: "/reset",
                Component: ResetPassword,
            }
        ],
    },
    {
        path: "me",
        Component: WithAuth(DashboardLayout),
        children: [
            {
                path: "create-category",
                Component: CreateCategory
            },
            {
                path: "all-categories",
                Component: AllCategories
            },
            {
                path: "edit-category/:id",
                Component: EditCategory,
            },
            {
                path: "create-blog",
                Component: CreateBlog
            },
            {
                path: "all-blogs",
                Component: AllCategories
            },
            {
                path: "edit-blog/:id",
                Component: EditBlog,
            },

        ]
    }
])

export default router;