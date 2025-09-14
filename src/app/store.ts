import {configureStore} from '@reduxjs/toolkit'
import {accountApi} from "../features/api/accountApi.ts";


export const store = configureStore({ //создаем Redux store с типовыми настройками
    reducer: {
        [accountApi.reducerPath]: accountApi.reducer, //импортируем accountApi, созданный с помощью createApi из RTK Query, который содержит конфигурацию для запросов к API
    },
    middleware: (getDefaultMiddleware) => // Добавляем middleware (берем из документации)
        getDefaultMiddleware().concat(accountApi.middleware),
})
/*
middleware в RTK Query — это мост между обьявленными API endpoint'ами и Redux store для обработки асинхронных данных с автоматическим кешем и реактивностью
 */

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
// Inferred type: {posts: PostsState, comments: CommentsState, users: UsersState}
export type AppDispatch = typeof store.dispatch

/*
В этом коде происходит настройка Redux store с интеграцией RTK Query через Redux Toolkit
 */