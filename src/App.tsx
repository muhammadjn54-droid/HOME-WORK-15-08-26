import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addJob, deleteUser } from './store/dataSlice'

export default function App() {
  const {dataRedex} = useSelector((store) => store.dataSlice)
  const dispatch = useDispatch();
  console.log(dataRedex);
  return (
    <div>
           {
            dataRedex.map((item) => (
              <div key={item.id}>
                <p>{item.job}</p>
                <p>{item.status}</p>
                <button onClick={() => dispatch(deleteUser(item.id))}>Delete</button>
              </div>
            ))
           }
    </div>
  )
}
