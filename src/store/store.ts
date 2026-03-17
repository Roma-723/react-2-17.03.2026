import { configureStore } from '@reduxjs/toolkit'
import  TodoAsync  from '../pages/reducers/todoAsync/todoAsync'

export const store = configureStore({
  reducer: { async:TodoAsync
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch