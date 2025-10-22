import React, { Component } from 'react'
import Global from '../Global'
import axios from 'axios'
import { Navigate } from 'react-router-dom'

export default class UpdateDepartamento extends Component {
    url=Global.apiDepartamentos
    cajaNumero=React.createRef();
    cajaNombre=React.createRef();
    cajaLocalidad=React.createRef();
    state={
        status:false
    }
    updateDepartamento=(event)=>{
        event.preventDefault();
        var request="api/departamentos";
        let id=parseInt(this.cajaNumero.current.value);
        let departamento={
            numero:id,
            nombre:this.cajaNombre.current.value,
            localidad:this.cajaLocalidad.current.value
        }
        axios.put(this.url+request,departamento).then(response=>{
            this.setState({
                status:true
            })
        })
    }
  render() {
    return (
      <div style={{margin:"auto", width:"50%"}}>
        {
            this.state.status == true &&
            <Navigate to="/"></Navigate>
        }
        <h1>Actualizar</h1>
        <form>
        <label>Id</label>
        <input type='text' ref={this.cajaNumero}></input>
        <label>nombre</label>
        <input type='text' ref={this.cajaNombre}></input>
        <label>Localidad</label>
        <input type='text' ref={this.cajaLocalidad}></input>
        <button className='btn btn-dark' onClick={this.updateDepartamento}>Actualizar</button>
        </form>
      </div>
    )
  }
}
