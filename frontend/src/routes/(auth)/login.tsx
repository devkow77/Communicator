import { createFileRoute, Link } from "@tanstack/react-router";
import { Button, Container, Input } from "@/components/ui";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/schemas/auth.schema";

export const Route = createFileRoute("/(auth)/login")({
  component: RouteComponent,
});

type LoginSchema = zod.infer<typeof loginSchema>;

const onSubmit = async (data: LoginSchema) => {
  console.log(data);
};

function RouteComponent() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "user@gmail.com",
      password: "Password123.",
    },
  });

  return (
    <div className="bg-dark-gray overflow-hidden text-white">
      <Container className="flex min-h-screen max-w-2xl items-center justify-center">
        <div className="animate-circle-style animate-floatRight from-sky-500 to-pink-700 opacity-20"></div>{" "}
        <div className="animate-circle-style animate-floatLeft from-sky-500 to-pink-700 opacity-20"></div>
        <div className="z-50 w-full">
          <h1 className="mb-4 text-lg font-bold">Log in to account</h1>
          <form
            onSubmit={handleSubmit(onSubmit)}
            method="POST"
            className="space-y-3"
          >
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
            <div className="flex flex-col gap-y-2">
              <Button className="bg-blue-500 text-sm text-white hover:bg-blue-600 lg:text-base">
                Log in
              </Button>
              <p className="text-center">or</p>
              <Link to="/register">
                <Button className="w-full bg-green-500 text-sm text-white hover:bg-green-600 lg:text-base">
                  Dont have account
                </Button>
              </Link>
            </div>
          </form>
        </div>
      </Container>
    </div>
  );
}
