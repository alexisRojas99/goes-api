# Sección 2: Resolución de Casos y Arquitectura

## 2.3 – Caso: Componentización

**En una aplicación web, tienes un formulario repetido en múltiples páginas. ¿Cómo lo harías reutilizable? Responde con una estrategia concreta usando alguno de los frameworks: React, Vue, Svelte o Blade.**

### Estrategia de Componentización de Formularios en React

Para resolver el problema de formularios repetidos en múltiples páginas de una aplicación web, propongo una estrategia de componentización en React que separa las preocupaciones y maximiza la reutilización.

#### Enfoque de Componentes Reutilizables

La solución se basa en una arquitectura de tres niveles:

1. **Componentes Base de Formulario**: Elementos atómicos reutilizables que representan cada tipo de campo (input, select, checkbox, etc.) con un estilo y comportamiento consistente.

2. **Hook Personalizado de Formulario**: Un hook (`useForm`) que gestiona toda la lógica común: manejo de estado, validación y envío del formulario.

3. **Componente Contenedor de Formulario**: Un componente flexible que utiliza el patrón de composición para permitir diferentes implementaciones manteniendo la lógica central.

#### Implementación Básica

```jsx
// Componente base de input (ejemplo simplificado)
const FormInput = ({ label, name, error, ...props }) => (
  <div className="form-field">
    <label htmlFor={name}>{label}</label>
    <input id={name} name={name} {...props} />
    {error && <div className="error">{error}</div>}
  </div>
);

// Hook personalizado para manejar la lógica del formulario
function useForm(initialValues, validate) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const inputValue = type === "checkbox" ? checked : value;
    setValues({ ...values, [name]: inputValue });
  };

  // Validar al perder el foco
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched({ ...touched, [name]: true });

    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);
    }
  };

  // Manejar envío del formulario
  const handleSubmit = (onSubmit) => (e) => {
    e.preventDefault();

    // Marcar todos los campos como tocados
    const touchedFields = Object.keys(values).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {}
    );
    setTouched(touchedFields);

    // Validar todos los campos
    if (validate) {
      const validationErrors = validate(values);
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length === 0) {
        onSubmit(values);
      }
    } else {
      onSubmit(values);
    }
  };

  return {
    values,
    errors,
    touched,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}

// Componente contenedor de formulario
const Form = ({ initialValues, validate, onSubmit, children }) => {
  const formProps = useForm(initialValues, validate);

  return (
    <form onSubmit={formProps.handleSubmit(onSubmit)}>
      {children(formProps)}
    </form>
  );
};
```

#### Uso en Diferentes Contextos

Con estos componentes, podemos implementar el mismo formulario en diferentes páginas:

```jsx
// Definición de validación reutilizable
const validateContactForm = (values) => {
  const errors = {};

  if (!values.name) errors.name = "El nombre es requerido";
  if (!values.email) errors.email = "El email es requerido";
  else if (!/\S+@\S+\.\S+/.test(values.email)) errors.email = "Email inválido";
  if (!values.message) errors.message = "El mensaje es requerido";

  return errors;
};

// Uso en la página de contacto
function ContactPage() {
  const handleSubmit = (values) => {
    sendContactEmail(values);
  };

  return (
    <div className="contact-page">
      <h1>Contacto</h1>

      <Form
        initialValues={{ name: "", email: "", message: "" }}
        validate={validateContactForm}
        onSubmit={handleSubmit}
      >
        {({ values, errors, touched, handleChange, handleBlur }) => (
          <>
            <FormInput
              label="Nombre"
              name="name"
              value={values.name}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.name && errors.name}
            />

            <FormInput
              label="Email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.email && errors.email}
            />

            <FormTextarea
              label="Mensaje"
              name="message"
              value={values.message}
              onChange={handleChange}
              onBlur={handleBlur}
              error={touched.message && errors.message}
            />

            <button type="submit">Enviar</button>
          </>
        )}
      </Form>
    </div>
  );
}

// Uso en otra página (soporte técnico)
function SupportPage() {
  const handleSubmit = (values) => {
    createSupportTicket(values);
  };

  return (
    <div className="support-page">
      <h1>Soporte Técnico</h1>

      <Form
        initialValues={{ name: "", email: "", message: "" }}
        validate={validateContactForm}
        onSubmit={handleSubmit}
      >
        {/* Mismo contenido de formulario que en ContactPage */}
      </Form>
    </div>
  );
}
```

#### Ventajas de esta Estrategia

1. **Separación de responsabilidades**: La lógica del formulario está desacoplada de la presentación.

2. **Reutilización**: Los mismos componentes y validaciones se utilizan en múltiples contextos.

3. **Consistencia**: Todos los formularios mantienen la misma apariencia y comportamiento.

4. **Mantenibilidad**: Cambios en la lógica o el diseño se realizan en un solo lugar.

5. **Flexibilidad**: El patrón de composición permite diferentes implementaciones visuales mientras se mantiene la lógica común.

Esta estrategia puede extenderse fácilmente para incluir:

- Validación asíncrona
- Gestión de errores del servidor
- Campos dinámicos
- Formularios multi-paso

Al implementar esta arquitectura, eliminamos la duplicación de código en toda la aplicación, facilitamos las pruebas y garantizamos una experiencia de usuario consistente.
