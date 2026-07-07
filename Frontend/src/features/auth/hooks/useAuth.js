import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import {
    login,
    register,
    logout,
    getMe
} from "../services/auth.api";

export const useAuth = () => {

    const context = useContext(AuthContext);

    const {
        user,
        setUser,
        loading,
        setLoading
    } = context;

    const handleLogin = async ({ email, password }) => {

        setLoading(true);

        try {

            const result = await login({ email, password });

            if (!result.success) {
                return result;
            }

            setUser(result.data.user);

            return {
                success: true,
                user: result.data.user
            };

        } finally {

            setLoading(false);

        }

    };

    const handleRegister = async ({ username, email, password }) => {

        setLoading(true);

        try {

            const result = await register({
                username,
                email,
                password
            });

            if (!result.success) {
                return result;
            }

            setUser(result.data.user);

            return {
                success: true,
                user: result.data.user
            };

        } finally {

            setLoading(false);

        }

    };

    const handleLogout = async () => {

        setLoading(true);

        try {

            const result = await logout();

            if (result.success) {
                setUser(null);
            }

            return result;

        } finally {

            setLoading(false);

        }

    };

    useEffect(() => {

        const getAndSetUser = async () => {

            try {

                const result = await getMe();

                if (result.success) {
                    setUser(result.data.user);
                } else {
                    setUser(null);
                }

            } finally {

                setLoading(false);

            }

        };

        getAndSetUser();

    }, []);

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout
    };

};