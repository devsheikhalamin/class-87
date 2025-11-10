
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useUpdateMutation, useViewCategoryQuery } from "@/redux/modules/Category/CategoryApi";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams, } from "react-router";
import { toast } from "sonner";
import { z } from "zod";


const formSchema = z.object({
    title: z.string().min(1, "title is required"),
});



function EditCategory() {

    const params = useParams();

    const [Update] = useUpdateMutation()

    const { data } = useViewCategoryQuery(params.id)

    const navigate = useNavigate();



    const form = useForm<z.infer<typeof formSchema>>({
        defaultValues: {
            title: "",
        },
        resolver: zodResolver(formSchema),
    });
    const onSubmit = async (data: z.infer<typeof formSchema>) => {

        try {
            const res = await Update({ data, id: params.id }).unwrap()


            if (res.status == "Sacssfully") {

                toast.success("Category is sacssfully")
            }

            navigate('/me/all-Categories');

        } catch (error) {
            toast.error("Category in flied")
            console.log(error);
        }
    };

    useEffect(() => {
        if (data) {
            console.log(data);
            form.setValue("title", data.data.title)

        }
    }, [data, form])
    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-muted mt-8">
                <div className="max-w-sm w-full flex flex-col items-center border-2 rounded-lg px-6 py-4">
                    <p className="mt-4 text-xl font-semibold tracking-tight text-emerald-600">
                        Update Category
                    </p>

                    <div className="my-7 w-full flex items-center justify-center overflow-hidden">
                        <Separator />
                        <span className="text-sm px-2">OR</span>
                        <Separator />
                    </div>
                    <Form {...form}>
                        <form
                            className="w-full space-y-4"
                            onSubmit={form.handleSubmit(onSubmit)}
                        >
                            <FormField
                                control={form.control}
                                name="title"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>category title</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="title"
                                                placeholder="title"
                                                className="w-full"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <Button type="submit" className="mt-4 w-full bg-emerald-700">
                                Update Category
                            </Button>
                        </form>
                    </Form>

                </div>
            </div>
        </>
    );
}

export default EditCategory;