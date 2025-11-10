import { CiSearch } from "react-icons/ci";
import { Button } from "@/components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,

    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"

export function Search() {
    return (
        <Dialog>
            <form>
                <DialogTrigger asChild>
                    <Button className="rounded-full" variant="outline"><CiSearch /></Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle>Search in blog</DialogTitle>

                    </DialogHeader>
                    <div className="grid gap-4">
                        <div className="grid gap-3">

                            <Input id="name-1" name="name" placeholder="Search here..." />
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild>
                            <Button variant="outline">Cancel</Button>
                        </DialogClose>
                        <button type="button" className="text-white bg-gradient-to-r from-teal-400 via-teal-500 to-teal-600 hover:bg-gradient-to-br focus:ring-4 focus:outline-none focus:ring-teal-300 dark:focus:ring-teal-800 font-medium rounded-lg text-sm px-5 py-2.5 text-center me-2 mb-2">save</button>
                    </DialogFooter>
                </DialogContent>
            </form>
        </Dialog>
    )
}
