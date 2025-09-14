import {useDispatch, useSelector} from 'react-redux'
import type {RootState, AppDispatch} from './store'
import { useGetPuseRegisterUserMutation, useFetchUserMutation, useUpdateUserMutation,useChangePasswordMutation} from "../../features/api/accountApi.ts";
import {useRegisterUserMutation} from "../features/api/accountApi.ts";

// Use throughout your app instead of plain `useDispatch` and `useSelector`
export const useAppDispatch = useDispatch.withTypes<AppDispatch>()
export const useAppSelector = useSelector.withTypes<RootState>()

export default function App() {
    // Получаем мутации из RTK Query как массив с функцией-триггером и объектом состояния
    const [registerUser, { data: registerData, error: registerError, isLoading: isRegisterLoading }] = useRegisterUserMutation();
    const [fetchUser, { data: fetchData, error: fetchError, isLoading: isFetchLoading }] = useFetchUserMutation();
    const [updateUser, { data: updateData, error: updateError, isLoading: isUpdateLoading }] = useUpdateUserMutation();
    const [changePassword, { data: changePasswordData, error: changePasswordError, isLoading: isChangePasswordLoading }] = useChangePasswordMutation();