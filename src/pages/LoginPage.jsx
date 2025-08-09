import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const LoginPage = () => {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [userMessage, setUserMessage] = useState("");
  const [passMessage, setPassMessage] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const handleLogin = () => {
    const userValid = user.length >= 3;
    const passValid = pass.length >= 8;
    if (!userValid) {
      alert("username needs to be 3 characters or more");
      return;
    }
    if (!passValid) {
      alert("Password needs to be 8 characters or more");
      return;
    }
    alert(`Username ${user} Password ${pass}`);
  };
  return (
    <main className="px-4 container py-8 flex flex-col justify-center items-center max-w-screen-md h-[80vh]">
      <form onSubmit={handleLogin} className="w-full max-w-[540px]">
        <Card>
          <CardHeader>
            <CardTitle>Welcome Back !</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col gap-2">
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                onChange={(e) => {
                  if (e.target.value.length < 3) {
                    setUserMessage("username needs to be 3 characters or more");
                  } else {
                    setUserMessage("");
                  }
                  setUser(e.target.value);
                }}
                id="username"
              />
              <p className="text-sm text-muted-foreground">{userMessage}</p>
            </div>
            <div>
              <Label htmlFor="pass">Password</Label>
              <Input
                onChange={(e) => {
                  if (e.target.value.length < 8) {
                    setPassMessage("Password needs to be 8 characters or more");
                  } else {
                    setPassMessage("");
                  }
                  setPass(e.target.value);
                }}
                id="pass"
                type={isChecked ? "text" : "password"}
              />
              <p className="text-sm text-muted-foreground">{passMessage}</p>
            </div>
            <div className="flex items-center space-x-2">
              <Checkbox
                onCheckedChange={(checked) => setIsChecked(checked)}
                id="show-password"
              />
              <Label htmlFor="show-password">Show Password</Label>
            </div>
          </CardContent>
          <CardFooter>
            <div className="flex flex-col space-y-4 w-full">
              <Button
                type="submit"
                disabled={user.length < 3 || pass.length < 8}
              >
                Login
              </Button>
              <Button variant="link" className="w-full">
                Sign Up
              </Button>
            </div>
          </CardFooter>
        </Card>
      </form>
    </main>
  );
};

export default LoginPage;
