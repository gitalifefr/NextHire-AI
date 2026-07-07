import Button from "../../../components/ui/Button";

const SocialLogin = () => {
  return (
    <div className="mt-6">

      <div className="relative my-6">

        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-zinc-700"></div>
        </div>

        <div className="relative flex justify-center">
          <span className="bg-zinc-900 px-4 text-sm text-zinc-400">
            OR
          </span>
        </div>

      </div>

      <Button
        variant="outline"
        className="w-full"
        type="button"
      >
        Continue with Google
      </Button>

    </div>
  );
};

export default SocialLogin;