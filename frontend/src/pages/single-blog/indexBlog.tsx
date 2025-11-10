import { Badge } from "@/components/ui/badge";
import { Link } from "react-router";

function IndexBlog() {
    return (
        <>
            <div className="flex flex-col gap-16 items-center justify-center px-6 py-16">
                <div className="text-center max-w-3xl">


                    <h1 className="mt-6 text-4xl sm:text-5xl md:text-6xl lg:text-7xl md:leading-[1.2] font-semibold tracking-tighter">
                        Customized Shadcn UI Blocks & Components
                    </h1>
                    <div className="flex items-center gap-3 justify-center py-6">
                        <Badge className="bg-primary/10 text-primary text-xs px-2 py-0.5 shadow-none">
                            Technology
                        </Badge>
                        <span className="font-medium text-xs text-muted-foreground">
                            5 min read
                        </span>
                    </div>
                    <div className="max-w-screen-lg">
                        <img className=" w-full rounded-md" src="https://i.postimg.cc/c4P4jv1d/pexels-mart-production-7089018.jpg" alt="image" />
                    </div>
                </div>
                <div className="container mx-auto bg-accent rounded-xl">
                    <div className="p-7 leading-[28px] text-justify">
                        <p className="text-foreground">Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima officiis necessitatibus rem quam quo exercitationem, deserunt omnis est in voluptates? Aliquid, obcaecati recusandae perferendis soluta facere id pariatur veniam, ipsum ullam praesentium laborum placeat esse fuga aspernatur voluptate quisquam temporibus officia molestias, perspiciatis exercitationem cum. Culpa repellat enim eaque, libero voluptatem quaerat accusamus neque commodi earum magni temporibus at vero ullam accusantium, aliquid nihil esse. Porro aliquam optio modi molestias consequatur nam totam dolore quidem neque sapiente aspernatur quis eaque nihil ab perspiciatis, eveniet aperiam pariatur qui veritatis impedit. Voluptates enim, soluta eligendi numquam aspernatur eius nobis est ipsa magni nihil, cum ab ad hic amet incidunt, dolorem quas culpa optio! Aliquid, fuga quam in iusto nihil perspiciatis! Unde ipsa impedit molestiae eligendi sit fugiat repellat sed repudiandae iure dignissimos tenetur quae sint facilis ab cumque deserunt, ex fuga? Pariatur veniam similique aliquid iusto exercitationem eum amet sequi sapiente. Consectetur tempora aut inventore beatae quo doloremque repellendus sed fugit maxime expedita laborum adipisci eos, atque voluptatum numquam rerum necessitatibus repellat id nobis praesentium! Consequuntur aut iure at, nemo itaque odit et earum debitis, magnam facilis laboriosam deserunt temporibus necessitatibus doloribus dolorum. Eos recusandae sint quaerat at placeat commodi consectetur officiis! Eaque repudiandae vel nulla repellat placeat doloremque animi obcaecati? Molestiae assumenda, nisi quo facilis repellat nesciunt ipsa distinctio. Id delectus recusandae doloribus a dolores eaque iure autem. Officiis pariatur alias ipsa sunt aspernatur doloremque hic facere dolore. Tempore sed in dolorum quae illum ullam nobis. Dolor voluptatibus voluptates natus molestiae ullam rem, nulla a labore, modi dolores consequuntur, praesentium quas nostrum hic culpa autem totam dicta minus vero? Autem amet mollitia pariatur illo magnam, eveniet, atque minus laborum nulla corrupti nesciunt necessitatibus fugiat. Et inventore ullam facilis at eos</p>
                    </div>
                </div>
                <div className="container mx-auto">
                    <ul className="flex justify-between">
                        <li className="max-w-[350px] border bg-gray-100 p-4 rounded-lg">
                            <Link to="/">
                                <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, ut. Eveniet asperiores </h4>
                                <div className="flex items-center gap-3 py-6">
                                    <Badge className="bg-primary/10 text-primary text-xs px-2 py-0.5 shadow-none">
                                        Technology
                                    </Badge>
                                    <span className="font-medium text-xs text-muted-foreground">
                                        5 min read
                                    </span>
                                </div>
                            </Link>
                        </li>

                        <li className="max-w-[350px] border bg-gray-100 p-4 rounded-lg">
                            <Link to="/">
                                <h4>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus, ut. Eveniet asperiores </h4>
                                <div className="flex items-center gap-3 py-6">
                                    <Badge className="bg-primary/10 text-primary text-xs px-2 py-0.5 shadow-none">
                                        Technology
                                    </Badge>
                                    <span className="font-medium text-xs text-muted-foreground">
                                        5 min read
                                    </span>
                                </div>
                            </Link>
                        </li>


                    </ul>
                </div>
            </div>
        </>
    );
}

export default IndexBlog;