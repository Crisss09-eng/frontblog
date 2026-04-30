import { useState } from "react";
import { supabase } from "../config/supabase";
const useFormulario = (objetoDatos = {}) => {

    const [formulario, setFormulario] = useState(objetoDatos);

  const serializarDatos = (formulario) => {
    const formData = new FormData(formulario);

    const objetoDatos = {};
    for (let [name, value] of formData) {
        objetoDatos[name] = value;
    }

    return objetoDatos;
  }


  const obtenrDatos = async (e) => {
  e.preventDefault();

  let datos = serializarDatos(e.target);

  try {
    // Si no hay fecha, poner la de hoy
    if (!datos.fecha) {
      datos.fecha = new Date().toISOString().split('T')[0];
    }
    
    const { data, error } = await supabase
      .from('articulos')
      .insert([datos])
      .select();

    if (error) throw error;

    console.log("articulo guardado", data);

    setFormulario({});
    e.target.reset();
  } catch (error) {
    console.error("error al enviar", error);
    alert("Error al guardar el artículo: " + error.message);
  }
};

  const cambiado = ({target}) => {
    const {name, value} = target;
    setFormulario({
        ...formulario,
        [name]: value
    });
  };
    return [formulario, obtenrDatos, cambiado];
}
 
export default useFormulario;