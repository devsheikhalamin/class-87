import mongoose from "mongoose";
export declare const Category: mongoose.Model<{
    title: string;
}, {}, {}, {}, mongoose.Document<unknown, {}, {
    title: string;
}, {}, {
    Timestamp: boolean;
    versionKey: "";
}> & {
    title: string;
} & {
    _id: mongoose.Types.ObjectId;
} & {
    "": number;
}, mongoose.Schema<any, mongoose.Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    Timestamp: boolean;
    versionKey: "";
}, {
    title: string;
}, mongoose.Document<unknown, {}, mongoose.FlatRecord<{
    title: string;
}>, {}, mongoose.ResolveSchemaOptions<{
    Timestamp: boolean;
    versionKey: "";
}>> & mongoose.FlatRecord<{
    title: string;
}> & {
    _id: mongoose.Types.ObjectId;
} & {
    "": number;
}>>;
//# sourceMappingURL=Category.model.d.ts.map