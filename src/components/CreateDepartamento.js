import React, { Component } from 'react';
import Global from '../Global';
import axios from 'axios';
import { Navigate } from 'react-router-dom';

export default class CreateDepartamento extends Component {
    url=Global.apiDepartamentos
    cajaNumero=React.createRef();
    cajaNombre=React.createRef();
    cajaLocalidad=React.createRef();
    state={
        status:false
    }

    insertDepartamento=(event)=>{
        event.preventDefault();
        var request="api/departamentos";
        let id=parseInt(this.cajaNumero.current.value);
        let departamento={
            numero:id,
            nombre:this.cajaNombre.current.value,
            localidad:this.cajaLocalidad.current.value
        }
        axios.post(this.url+request,departamento).then(response=>{
            this.setState({
                status:true
            })
        })
    }
  render() {
    return (
      <div>
        {
            this.state.status == true &&
            <Navigate to="/"></Navigate>
        }
        <h1>Crear</h1>
        <form>
        <label>Id</label>
        <input type='text' ref={this.cajaNumero}></input>
        <label>nombre</label>
        <input type='text' ref={this.cajaNombre}></input>
        <label>Localidad</label>
        <input type='text' ref={this.cajaLocalidad}></input>
        <button className='btn btn-dark' onClick={this.insertDepartamento}>Crear</button>
        </form>
      </div>
    )
  }
}
