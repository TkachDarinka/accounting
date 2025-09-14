import ProfileData from "./ProfileData.tsx";
import UpdateData from "./UpdateData.tsx";
import {useAppDispatch} from "../../app/hooks.ts";
import {clearToken} from "../../features/token/tokenSlice.ts";
import {clearUser} from "../../features/user/userSlice.ts";

/*
Profile — это функциональный React-компонент с кнопкой выхода.
При клике кнопки вызывается функция, которая диспатчит в Redux действия очистки пользователя и токена.
Кроме этого, отображаются дочерние компоненты для просмотра и обновления профиля.
 */
const Profile = () => {
    const dispatch = useAppDispatch();

    const handleClickLogOut = () => { //Определяется функция-обработчик handleClickLogOut для события выхода из профиля (логаута)
        dispatch(clearUser()); //При вызове отправляется экшен clearUser (из userSlice), который очищает данные пользователя из состояния
        dispatch(clearToken()); //отправляется экшен clearToken (из tokenSlice), который очищает (удаляет) токен аутентификации из состояния
    }

    return (
        <div>
            <ProfileData/>
            <button onClick={handleClickLogOut}>LogOut</button>
            <UpdateData/>
        </div>
    );
};

export default Profile;