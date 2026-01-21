import { useForm, type SubmitHandler } from "react-hook-form"
import type { IRegisterFormInput } from "../interfaces"
import toast from "react-hot-toast"
import { Link, useNavigate } from "react-router-dom"
import { useSignUserDataMutation } from "../app/features/auth/RegisterAPI"

export default function RegisterPage() {
    const [signUserData, { isLoading }] = useSignUserDataMutation()
    const navigate = useNavigate()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IRegisterFormInput>()

    const onSubmit: SubmitHandler<IRegisterFormInput> = async (data) => {
        try {
           await signUserData(data).unwrap()
        
            toast.success(" Registered successfully ✅")
             navigate("/")
        } catch (error) { 
            toast.error(`Failed to Register your data ❌`)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-md  p-6 rounded-xl    bg-gray-800
          shadow-2xl space-y-4"
            >
                <div className="flex justify-center items-center">
                    <h1 className="font-bold text-3xl">  Sign Up </h1>
               
               </div>

                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        username
                    </label>
                    <input
                        {...register("username", { required: "username is required" })}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.username && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.username.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        email
                    </label>
                    <input
                        {...register("email", { required: "email is required" })}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.email && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.email.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        password
                    </label>
                    <input
                    type="password"
                        {...register("password", { required: "password is required" })}
                        className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.password && (
                        <p className="text-red-500 text-sm mt-1">
                            {errors.password.message}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full py-2 rounded-md bg-blue-600 text-white font-medium hover:bg-blue-700 transition disabled:opacity-50"
                >
                    {isLoading ? "Registering..." : "Register"}
                </button>

<div className="flex justify-center text-gray-500">
                  <Link to="/login">already have an account?</Link>
                </div>
            </form>
        </div>
    )
}
