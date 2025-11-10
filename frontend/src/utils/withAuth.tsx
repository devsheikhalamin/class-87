import { useMeQuery } from "@/redux/modules/authApi/auth.api";
import type { ComponentType } from "react";
import { Navigate } from "react-router";




export const WithAuth = (Component: ComponentType) => {
    return function WitheAuthComponent() {
        const { data, isLoading } = useMeQuery(undefined);


        if (isLoading) {
            return <p>Loading...</p>
        }


        if (data?.status === "Sacssfully") {

            return <Component />;
        }

        return < Navigate to="/login" replace />
    }

}