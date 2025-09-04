import React from "react"
import { useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"

// ✅ Validation schema
const schema = yup.object().shape({
  name: yup.string().required("Name is required").min(3, "Name must be at least 3 characters"),
  email: yup.string().required("Email is required").email("Enter a valid email"),
  password: yup.string()
    .required("Password is required")
    .min(8, "Password must be at least 8 characters")
    .matches(/[A-Z]/, "Password must contain at least one uppercase letter")
    .matches(/[0-9]/, "Password must contain at least one number"),
})

export default function Register() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema),
  })

  const onSubmit = (data) => {
    console.log("Register form submitted:", data)
    alert("Registration successful ✅ (check console)")
  }

  return (
    <section className="container stack gap-md">
      <h1>Register</h1>
      <p>Create a new account with proper validation.</p>

      <form className="stack gap-sm" style={{ maxWidth: "400px" }} onSubmit={handleSubmit(onSubmit)}>
        <label>
          Name:
          <input type="text" {...register("name")} />
          {errors.name && <span className="error">{errors.name.message}</span>}
        </label>
        <label>
          Email:
          <input type="email" {...register("email")} />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </label>
        <label>
          Password:
          <input type="password" {...register("password")} />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </label>
        <button className="btn" type="submit">Register</button>
      </form>
    </section>
  )
}
