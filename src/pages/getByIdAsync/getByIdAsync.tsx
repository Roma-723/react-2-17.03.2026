import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { getById } from '../reducers/todoAsync/todoAsync'

const GetByIdAsync = () => {
    const { id } = useParams()
    const dispatch = useDispatch()
    const { user } = useSelector((state) => state.async)
    useEffect(() => {
        dispatch(getById(id))
    }, [])
    return (
        <div>
       <div>
         <p>{user?.name}</p>
         <p>{user?.email}</p>
         <img src={user?.img} alt="" />
       </div>
        </div>
    )
}

export default GetByIdAsync
