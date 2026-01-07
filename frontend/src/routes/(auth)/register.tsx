import { Button, Container, Input } from "@/components/ui";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema } from "@/schemas/auth.schema";

export const Route = createFileRoute("/(auth)/register")({
  component: RouteComponent,
});

type RegisterSchema = zod.infer<typeof registerSchema>;

const onSubmit = async (data: RegisterSchema) => {
  console.log(data);
};

function RouteComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "User 1",
      email: "user@gmail.com",
      password: "Password123.",
      repeat_password: "Password123.",
      accepted_terms: false,
    },
    mode: "onChange",
  });

  return (
    <div className="bg-dark-gray overflow-hidden text-white">
      <Container className="flex min-h-screen max-w-2xl items-center justify-center">
        <div
          className={`${isValid ? "from-green-500 to-teal-500" : "from-red-500 to-yellow-500"} animate-circle-style animate-floatRight opacity-20`}
        />{" "}
        <div
          className={`${isValid ? "from-green-500 to-teal-500" : "from-red-500 to-yellow-500"} animate-circle-style animate-floatLeft opacity-20`}
        ></div>
        <div className="z-50 w-full">
          <h1 className="mb-4 text-lg font-bold">Register new account</h1>
          <form
            onSubmit={handleSubmit(onSubmit)}
            method="POST"
            className="space-y-3"
          >
            <Input
              id="username"
              placeholder="Enter username..."
              type="text"
              error={errors.username?.message}
              {...register("username")}
            />
            <Input
              id="email"
              placeholder="Enter email..."
              type="text"
              error={errors.email?.message}
              {...register("email")}
            />
            <Input
              id="password"
              placeholder="Enter password..."
              type="text"
              error={errors.password?.message}
              {...register("password")}
            />
            <Input
              id="repeat_password"
              placeholder="Repeat password..."
              type="text"
              error={errors.repeat_password?.message}
              {...register("repeat_password")}
            />
            <div className="flex flex-wrap items-center gap-2">
              <input
                id="accepted_terms"
                type="checkbox"
                {...register("accepted_terms")}
              />{" "}
              <label
                htmlFor="accepted_terms"
                className={`${errors.accepted_terms ? "text-red-500" : ""} cursor-pointer text-sm`}
              >
                I agree to the Terms and Conditions
              </label>
            </div>
            <div className="flex flex-col gap-y-2">
              <Button className="bg-green-500 text-sm text-white hover:bg-green-600 lg:text-base">
                Create new account
              </Button>
              <p className="text-center">or</p>
              <Link to="/login">
                <Button className="w-full bg-blue-500 text-sm text-white hover:bg-blue-600 lg:text-base">
                  Already have account
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
