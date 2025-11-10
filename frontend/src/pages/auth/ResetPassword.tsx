
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { useResetPasswordMutation } from "@/redux/modules/authApi/auth.api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Link, useNavigate, } from "react-router";
import { toast } from "sonner";
import { z } from "zod";



const formSchema = z
    .object({


        password: z
            .string()
            .min(5, "Password must be at least 8 characters long."),


        confirm_password: z
            .string()
            .min(5, "Confirm Password must be at least 8 characters long."),
    })
    .refine((data) => data.password === data.confirm_password, {
        path: ["confirm_password"],
        message: "Passwords do not match.",
    });



function ResetPassword() {

    const navigate = useNavigate();

    const [ResetPassword] = useResetPasswordMutation();

    const form = useForm<z.infer<typeof formSchema>>({
        defaultValues: {

            password: "",
            confirm_password: "",
        },
        resolver: zodResolver(formSchema),
    });
    const onSubmit = async (data: z.infer<typeof formSchema>) => {

        try {
            await ResetPassword(data).unwrap();
            navigate('/login');


        } catch (error) {
            console.log(error);
            toast.error("Failed to reset password");
        }

    };
    return (
        <>
            <div className="min-h-screen flex items-center justify-center bg-muted mt-8">
                <div className="max-w-sm w-full flex flex-col items-center border rounded-lg px-6 py-8 shadow-sm/5 bg-card">
                    <p className="mt-4 text-xl font-semibold tracking-tight">
                        Forget Your Password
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
                                name="password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder="Password"
                                                className="w-full"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            <FormField
                                control={form.control}
                                name="confirm_password"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Confirm password</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="password"
                                                placeholder="Confirm password"
                                                className="w-full"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <Button type="submit" className="mt-4 w-full">
                                Sign Up
                            </Button>
                        </form>
                    </Form>
                    <div className="mt-5 space-y-5">
                        <Link
                            to="#"
                            className="text-sm block underline text-muted-foreground text-center"
                        >
                            Forgot your password?
                        </Link>
                        <p className="text-sm text-center">
                            Don&apos;t have an account?
                            <Link to="#" className="ml-1 underline text-muted-foreground">
                                Create account
                            </Link>
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
}

export default ResetPassword;