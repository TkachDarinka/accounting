import {createApi, fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import type {UserData, UserRegister} from "../../utils/types";
import {base_url, createToken} from "../../utils/constants";
import type {RootState} from "../../app/store";
import changePassword from "../../components/Profile/ChangePassword.tsx";
import {createAsyncThunk} from "@reduxjs/toolkit";


export const accountApi = createApi({
    reducerPath: "accountApi",
    baseQuery: fetchBaseQuery({
        baseUrl: base_url,
        prepareHeaders: (headers, {getState}) => {
            const state = getState() as RootState;
            if (state?.token) {
                headers.set("Authorization", state.token);
            }
            return headers;
        },
    }),
    endpoints: (builder) => ({
        registerUser: builder.mutation<{ user: UserData; token: string }, UserRegister>({
            query: (user) => ({
                url: "/account/user",
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: user,
            }),
        }),

        fetchUser: builder.mutation<{ user: UserData; token: string }, UserRegister>({
            query: (token: string) => ({
                url: "/account/login",
                method: "POST",
                headers: {
                    'Authorization': token
                }
            }),
        }),

        updateUser: builder.mutation<UserData, UserData>({
            query: (user) => ({
                url: `/account/user/${user.login}`,
                method: "PATCH",
                headers: {"Content-Type": "application/json"},
                body: user,
            }),
        }),

        export const changePassword = createAsyncThunk<string,
            { oldPassword: string, newPassword: string }, { state: RootState }>(
            'user/password',
            async ({oldPassword, newPassword}, {getState}) => {
                const response = await fetch(`${base_url}/account/password`,
                    {
                        method: 'PATCH',
                        headers: {
                            'Authorization': createToken(getState().user.login, oldPassword),
                            'X-Password': newPassword
                        }
                    })
                if (response.status === 401) {
                    throw new Error(`login or password is incorrect`);
                }
                if (!response.ok) {
                    throw new Error(`Something went wrong: ${response.statusText}`);
                }

                return createToken(getState().user.login, newPassword);
            }),
    }),

})

export const {
    useRegisterUserMutation,
    useFetchUserMutation,
    useUpdateUserMutation,
} = accountApi;