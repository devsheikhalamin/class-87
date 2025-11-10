"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_route_1 = require("../modules/user.route");
const auth_route_1 = require("../modules/auth/auth.route");
const payment_route_1 = require("../modules/payment/payment.route");
const Category_route_1 = require("../modules/Category/Category.route");
const blog_route_1 = require("../modules/blog/blog.route");
const proUser_route_1 = require("../modules/proUser/proUser.route");
const router = (0, express_1.Router)();
const routeList = [
    {
        path: "/user",
        route: user_route_1.userRoute,
    },
    {
        path: "/auth",
        route: auth_route_1.authRoute,
    },
    {
        path: "/payment",
        route: payment_route_1.PaymentRoute,
    },
    {
        path: "/category",
        route: Category_route_1.categoryRoute
    },
    {
        path: "/blog",
        route: blog_route_1.blogRoute,
    },
    {
        path: "/proUser",
        route: proUser_route_1.ProUserRoute,
    },
];
routeList.forEach(route => {
    router.use(route.path, route.route);
});
exports.default = router;
//# sourceMappingURL=index.js.map