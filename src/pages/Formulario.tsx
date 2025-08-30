import { useForm } from "react-hook-form";
// Componente Formulario de contacto
interface FormData {
  nombre: string;
  email: string;
}

function Formulario() {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const onSubmit = async (data: FormData) => {
    console.log(data);
  };

  return (
    <div className="formulario card p-4 shadow mx-auto" style={{maxWidth: '600px'}}>
      <h1 className="display-4 text-success mb-3">Contacto</h1>
      <p className="lead">Envíanos un mensaje y nos pondremos en contacto contigo</p>

      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input {...register("nombre", { required: true })} className="form-control" />
          {errors.nombre && <span className="text-danger">Este campo es requerido</span>}
        </div>
        <div className="mb-3">
          <label className="form-label">Correo electrónico</label>
          <input {...register("email", { required: true, pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/ })} className="form-control" />
          {errors.email && <span className="text-danger">Este campo es requerido y debe ser un correo electrónico válido</span>}
        </div>
        <button type="submit" className="btn btn-success">Enviar</button>
      </form>
    </div>
  );
}

export default Formulario;