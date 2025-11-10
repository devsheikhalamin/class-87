import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { useAllQuery } from "@/redux/modules/blog/blog.api";

import {
    BadgeDollarSign,
    Bike,
    BookHeart,
    BriefcaseBusiness,
    ChevronRight,
    Cpu,
    FlaskRound,
    HeartPulse,
    Scale,
} from "lucide-react";
import { Link } from "react-router";

const categories = [
    { name: "Technology", totalPosts: 10, icon: Cpu },
    { name: "Business", totalPosts: 5, icon: BriefcaseBusiness },
    { name: "Finance", totalPosts: 8, icon: BadgeDollarSign },
    { name: "Health", totalPosts: 12, icon: HeartPulse },
    { name: "Lifestyle", totalPosts: 15, icon: BookHeart },
    { name: "Politics", totalPosts: 20, icon: Scale },
    { name: "Science", totalPosts: 25, icon: FlaskRound },
    { name: "Sports", totalPosts: 30, icon: Bike },
];

const MainPage = () => {

    const { data, isLoading } = useAllQuery()

    return (
        <div className="overflow-x-hidden max-w-7xl mx-auto py-10 lg:py-4 px-4 lg:px-4 flex flex-col lg:flex-row items-start gap-10 mt-10">

            {/* Blog Grid */}

            <div className="lg:colspan-8">
                {isLoading && <div className="py-5 text-center font-medium">data is loading please wait</div>}
                {!isLoading && data &&

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 mt-2">
                        {data.data.map((blog: any) => (
                            <Card
                                key={blog}
                                className="shadow-sm border rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 relative">
                                <Badge className="absolute top-10 right-10 rotate-45 rounded-none px-10 uppercase translate-x-1/2 -translate-y-1/2">
                                    Most Popular
                                </Badge>
                                <CardHeader className="p-0">
                                    <img src={blog.imageUrl} alt="" />
                                </CardHeader>
                                <CardContent className="p-4">
                                    <div className="flex items-center gap-3">
                                        <Badge className="bg-primary/10 text-primary text-xs px-2 py-0.5 shadow-none">
                                            {blog.category?.title}
                                        </Badge>
                                        <span className="font-medium text-xs text-muted-foreground">
                                            {blog.title}
                                        </span>
                                    </div>
                                    <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight line-clamp-2">
                                        {blog.subTitle}
                                    </h3>

                                    <Button
                                        asChild
                                        size="sm"
                                        className="mt-4 shadow-none text-sm flex items-center gap-1 py-6"
                                    >
                                        <Link to="/single-blog/index">
                                            Read more <ChevronRight className="h-4 w-4 " />
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                }
            </div>

            {/* Sidebar */}
            <aside className="sticky top-8 shrink-0 lg:w-80">

                <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-1 gap-3">
                    {categories.map((category) => (
                        <div
                            key={category.name}
                            className="flex items-center justify-between gap-2 bg-muted/40 dark:bg-muted/20 p-3 rounded-lg hover:bg-muted/60 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <category.icon className="h-5 w-5 text-primary" />
                                <span className="font-medium text-sm">
                                    {category.name}
                                </span>
                            </div>
                            <Badge className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                                {category.totalPosts}
                            </Badge>
                        </div>
                    ))}
                </div>
            </aside>
        </div>
    );
};

export default MainPage;
