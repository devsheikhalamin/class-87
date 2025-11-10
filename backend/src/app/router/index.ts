import { Router } from "express";
import { userRoute } from "../modules/user.route";
import { authRoute } from "../modules/auth/auth.route";
import { PaymentRoute } from "../modules/payment/payment.route";
import { categoryRoute } from "../modules/Category/Category.route";
import { blogRoute } from "../modules/blog/blog.route";
import { ProUserRoute } from "../modules/proUser/proUser.route";

const router = Router();

interface IRoute {
    path: string;
    route: Router;
}

const routeList: IRoute[] = [
    {
        path: "/user",
        route: userRoute,
    },
    {
        path: "/auth",
        route: authRoute,
    },
    {
        path: "/payment",
        route: PaymentRoute,
    },
    {
        path: "/category",
        route: categoryRoute
    },
    {
        path: "/blog",
        route: blogRoute,
    },
    {
        path: "/proUser",
        route: ProUserRoute,
    },
]
routeList.forEach(route => {
    router.use(route.path, route.route)
})

export default router;
