import { Button } from "@/components/ui/button";
import { MdOutlineEdit } from "react-icons/md";
import { MdDeleteOutline } from "react-icons/md";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table"
import { useDeleteMutation, useGetCategoriesQuery } from "@/redux/modules/Category/CategoryApi";
import { Link } from "react-router";
import { toast } from "sonner";

function AllCategories() {
    const { data, isLoading } = useGetCategoriesQuery(undefined)

    const [catDelete] = useDeleteMutation();
    const handleDelete = async (id: string) => {
        const isConfirm = confirm("really delete")

        if (!isConfirm) {
            return;
        }
        try {
            await catDelete(id);
            toast.success("Category remove Sacssfully")
        } catch (error) {
            console.log(error);

        }
    }

    return (
        <>
            <h1 className="text-2xl text-center font-bold mb-8">All Categories</h1>
            <Table className="border-2 max-w-screen-md mx-auto">
                <TableHeader>
                    <TableRow>
                        <TableHead>CN</TableHead>
                        <TableHead>title</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        {isLoading &&
                            <TableCell colSpan={3}>Loading....</TableCell>
                        }
                    </TableRow>
                    {data && data.data.map(((cate: { _id: string, title: string }, index: number) => (

                        <TableRow key={cate._id}>
                            <TableCell>{index + 1}</TableCell>
                            <TableCell>{cate.title}</TableCell>

                            <TableCell className="text-right">
                                <div className="inline-flex gap-2.5">
                                    <Button asChild className="bg-green-500 cursor-pointer">
                                        <Link to={`/me/edit-Category/${cate._id}`}>
                                            <MdOutlineEdit />
                                        </Link>
                                    </Button>
                                    <Button onClick={() => handleDelete(cate._id)} className="bg-red-500 cursor-pointer">
                                        <MdDeleteOutline />
                                    </Button>
                                </div>
                            </TableCell>
                        </TableRow>

                    )))
                    }
                </TableBody>
            </Table>
        </>
    );
}

export default AllCategories;