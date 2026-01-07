import { createFileRoute, Link } from "@tanstack/react-router";
import { Container, Button } from "@/components/ui/index";

export const Route = createFileRoute("/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div className="bg-dark-gray overflow-hidden text-white">
      <Container className="flex h-screen max-w-xl items-center justify-center">
        <div className="animate-circle-style animate-floatRight from-green-500 to-teal-700 opacity-60"></div>
        <div className="animate-circle-style animate-floatLeft from-sky-500 to-blue-700 opacity-60"></div>
        <div className="z-50 space-y-4">
          <h1 className="text-center text-3xl font-bold">
            M<span className="text-teal-500 opacity-40">3</span>eting
          </h1>
          <p className="text-center font-medium">
            Communicate safe with your friends in 5 seconds!
          </p>
          <div className="flex items-center justify-center gap-x-4">
            <Link to="/login">
              <Button className="bg-sky-500 text-white hover:bg-sky-600">
                Log in
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-green-500 text-white hover:bg-green-600">
                Create account
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
