import { Request } from "express";
export declare const CategoryServices: {
    create: (req: Request) => Promise<import("mongoose").Document<unknown, {}, {
        title: string;
    }, {}, {
        Timestamp: boolean;
        versionKey: "";
    }> & {
        title: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        "": number;
    }>;
    update: (req: Request, id: string) => Promise<(import("mongoose").Document<unknown, {}, {
        title: string;
    }, {}, {
        Timestamp: boolean;
        versionKey: "";
    }> & {
        title: string;
    } & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        "": number;
    }) | null>;
};
//# sourceMappingURL=Category.services.d.ts.map