import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addUser, checkUser, deleteUser, editUser, getUser, searchUser } from '../reducers/todoAsync/todoAsync'
import { useFormik } from 'formik'
import { Link } from 'react-router-dom'

const TodoAsync = () => {
  const { data } = useSelector((store) => store.async)
  const dispatch = useDispatch()
  const [modal, setModal] = useState(false)
  const [idx, setIdx] = useState(null)
  const [search, setSearch] = useState("")
  const { handleChange, handleSubmit, resetForm, values, setFieldValue } = useFormik({
    initialValues: {
      name: "",
      age: "",
      email: "",
      img: "",
    },
    onSubmit: (values) => {
      if (idx) {
        dispatch(editUser({
          id: idx,
          name: values.name,
          age: values.age,
          email: values.email,
          img: values.img,
        }))
        setIdx(null)
      }
      else {
        dispatch(addUser(values))
      }
      resetForm()
      setModal(false)
    }
  })

  useEffect(() => {
    dispatch(getUser())
  }, [])


  function handleOpen(e) {
    setFieldValue("name", e.name)
    setFieldValue("age", e.age)
    setFieldValue("email", e.email)
    setFieldValue("img", e.img)
    setIdx(e.id)
    setModal(true)
  }


  return (
    <div className="max-w-6xl mx-auto p-6">

      <button
        onClick={() => setModal(true)}
        className="mb-6 bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700"
      >
        + Add User
      </button>
      <input type="text" onChange={(e) => dispatch(searchUser(e.target.value))} />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        {data?.map((e) => (
          <div key={e.id} className="bg-white shadow-lg rounded-xl p-4 hover:shadow-xl transition">

            <img
              src={e.img}
              className="w-full h-48 object-cover rounded-lg"
            />

            <div className="mt-3 space-y-1">
              <p className="font-semibold text-lg">{e.name}</p>
              <p className="text-gray-500">Age: {e.age}</p>
              <p className="text-gray-500">{e.email}</p>
              <p className={e.status ? "text-green-600" : "text-red-500"}>
                {e.status ? "active" : "inactive"}
              </p>
            </div>

            <div className="flex gap-2 mt-4 items-center">

              <button
                onClick={() => dispatch(deleteUser(e.id))}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Delete
              </button>

              <button onClick={() => handleOpen(e)} className="px-3 py-1 bg-blue-500 text-white rounded hover:bg-blue-600">
                Edit
              </button>
              <Link to={`/getbyidasync/${e.id}`}>
                <button className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600">
                  Info
                </button>
              </Link>

              <input
                checked={e.status}
                onChange={() => dispatch(checkUser({ ...e, status: !e.status }))}
                type="checkbox"
                className="ml-auto w-5 h-5"
              />
            </div>
          </div>
        ))}

      </div>

      {modal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">

          <div className="bg-white p-6 rounded-xl w-[320px]">

            <form onSubmit={handleSubmit} className="flex flex-col gap-3">

              <input
                name="name"
                value={values.name}
                onChange={handleChange}
                placeholder="name"
                className="border p-2 rounded"
              />

              <input
                name="age"
                value={values.age}
                onChange={handleChange}
                placeholder="age"
                className="border p-2 rounded"
              />

              <input
                name="email"
                value={values.email}
                onChange={handleChange}
                placeholder="email"
                className="border p-2 rounded"
              />

              <input
                name="img"
                value={values.img}
                onChange={handleChange}
                placeholder="image url"
                className="border p-2 rounded"
              />

              <button className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700">
                Save
              </button>

              <button
                type="button"
                onClick={() => setModal(false)}
                className="bg-gray-400 text-white p-2 rounded">
                Close
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}

export default TodoAsync