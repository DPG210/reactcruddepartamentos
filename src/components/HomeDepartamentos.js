import React, { Component } from 'react';
import Global from '../Global';
import loadingImage from './../assets/imagenes/icono-carga.jpg';
import axios from 'axios';
import { NavLink } from 'react-router-dom';

export default class HomeDepartamentos extends Component {
  url= Global.apiDepartamentos;
  state={
    status:true,
    departamentos:[]
  }

  loadDepartamentos=()=>{
    var request="api/departamentos";
    axios.get(this.url+request).then(response=>{
      this.setState({
        status:false,
        departamentos:response.data
      })
    })
  }
  componentDidMount=()=>{
    this.loadDepartamentos();
  }

  deleteDepartamento=(idDepartamento)=>{
    var request="api/departamentos/"+idDepartamento;
    axios.delete(this.url+request).then(response=>{
      console.log("Delete");
      this.loadDepartamentos();
    })
  }

  render() {
    if(this.state.status == true){
      return(<img src={loadingImage} alt="loading..."></img>)
    }else{
    return (
      <div style={{margin:"auto", width:"50%"}}>
        <table className='table table-dark'>
          <thead>
            <tr>
              <th>id</th>
              <th>nombre</th>
              <th>localidad</th>
            </tr>
          </thead>
          <tbody>
            {
              this.state.departamentos.map((departamento,index)=>{
                return(<tr key={index}>
                  <td>{departamento.numero}</td>
                  <td>{departamento.nombre}</td>
                  <td>{departamento.localidad}</td>
                  <td>
                    <NavLink className="btn btn-info" 
                    to={"/update/"+departamento.numero
                      +"/"+departamento.nombre
                      +"/"+departamento.localidad
                    }>
                      Actualizar
                    </NavLink>
                  </td>
                  <td>
                    <button onClick={()=>{this.deleteDepartamento(departamento.numero)}}>
                      Borrar
                    </button>
                  </td>
                </tr>)
              })
            }
          </tbody>
        </table>
      </div>
    )
  }
  }
}
