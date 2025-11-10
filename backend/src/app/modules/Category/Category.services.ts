
import { Request } from "express"
import { Category } from "./Category.model"

const create = async (req: Request) => {
    const createCategory = Category.insertOne(req.body)
    return createCategory;
}

const update = async (req: Request, id: string) => {
    const createCategory = Category.findByIdAndUpdate(id, req.body)
    return createCategory;
}


export const CategoryServices = {
    create,
    update,
}