import { useState } from "react";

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
    const response = await fetch("http://localhost:3000/articulos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(datos),
    });

    const resultado = await response.json();
    console.log("articulo guardado", resultado);

    setFormulario({});
    e.target.reset();
  } catch (error) {
    console.error("error al enviar", error);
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