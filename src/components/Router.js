import React, { Component } from 'react'
import { BrowserRouter, Route, Routes, useParams } from 'react-router-dom'
import MenuDepartamentos from './MenuDepartamentos'
import HomeDepartamentos from './HomeDepartamentos'
import CreateDepartamento from './CreateDepartamento'
import UpdateDepartamento from './UpdateDepartamento'

export default class Router extends Component {
  render() {
    function UpdateElement (){
        let {id,nombre,localidad} = useParams();

        return <UpdateDepartamento id={id} nombre={nombre} localidad={localidad}></UpdateDepartamento>
    }
    return (
      <BrowserRouter>
      <MenuDepartamentos></MenuDepartamentos>
        <Routes>
            <Route path="/" element={<HomeDepartamentos></HomeDepartamentos>}></Route>
            <Route path="/create" element={<CreateDepartamento></CreateDepartamento>}></Route>
            <Route path="/update/:id/:nombre/:localidad" element={<UpdateElement></UpdateElement>}></Route>
        </Routes>
      </BrowserRouter>
    )
  }
}
