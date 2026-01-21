import { useForm, type SubmitHandler } from "react-hook-form"
import type { ILoginFormInput } from "../interfaces"
import toast from "react-hot-toast"
import { ShieldUser } from "lucide-react"
import { useAddUserDataMutation } from "../app/features/auth/LoginAPI"
import { Link, useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { loginSuccess } from "../app/features/auth/AuthSlice"

export default function LoginPage() {
    const [addUserData, { isLoading }] = useAddUserDataMutation()
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ILoginFormInput>()

   const onSubmit: SubmitHandler<ILoginFormInput> = async (data) => {
  try {
    const response = await addUserData(data).unwrap()
    localStorage.setItem("token", response.token)
    localStorage.setItem("username", data.username)

    dispatch(loginSuccess({
      token: response.token,
      username: data.username,
    }))

    toast.success("Logged in successfully ✅")
    navigate("/")
  } catch (error: any) {
    toast.error(error?.data?.message || "Login failed ❌")
  }
}


    return (
        <div className="min-h-screen flex items-center justify-center px-4">
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="w-full max-w-md     bg-gray-800
          shadow-2xl p-6 rounded-xl space-y-4"
            >
                <div className="flex justify-center items-center">
                    <ShieldUser size={50} />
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
                    {isLoading ? "logging in..." : "login"}
                </button>

                <div className="flex justify-center text-gray-500">

                    <Link to="/Register">don't have an account ? sign up ?</Link>
                </div>
            </form>
        </div>
    )
}
