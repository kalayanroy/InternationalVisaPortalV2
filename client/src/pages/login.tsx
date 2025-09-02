import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuthState } from "@/hooks/useAuth";
import { Eye, EyeOff, User, Lock } from "lucide-react";
import {
  GoogleOAuthProvider,
  GoogleLogin,
  googleLogout,
} from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const clientId =
  "479741776884-7el6u9pr9vjmpqrlg020hqp8c0csjpok.apps.googleusercontent.com";
import Header from "@/components/header";
import websiteLogo from "@assets/logoForWebsite.png";
import bgImage from "@assets/Extra-Section-1.jpg"; // <-- তোমার image path
function LoginForm() {
  const [, setLocation] = useLocation();
  const { login } = useAuthState();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const userData = await login(formData.username, formData.password);
      toast({
        title: "Login Successful",
        description: "Welcome back!",
      });

      if (userData.role === "admin") {
        setLocation("/admin-dashboard");
      } else {
        setLocation("/");
      }
    } catch (error) {
      toast({
        title: "Login Failed",
        description:
          error instanceof Error
            ? error.message
            : "Please check your credentials",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      // Send the credential to your backend
      const response = await fetch("/api/auth/google/callback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });

      if (response.ok) {
        const data = await response.json();
        console.log("Google login response:", data);
        
        // Handle successful login - properly update authentication state
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        
        toast({
          title: "Login Successful",
          description: `Welcome ${data.user.firstName || data.user.username}! You've been signed in with Google.`,
        });

        // Force page refresh to update authentication state
        if (data.user?.role === "admin") {
          window.location.href = "/admin-dashboard";
        } else {
          window.location.href = "/";
        }
      } else {
        const errorData = await response.json();
        console.error("Google login error:", errorData);
        throw new Error(errorData.message || "Google login failed");
      }
    } catch (error) {
      console.error("Google authentication error:", error);
      toast({
        title: "Google Login Failed",
        description: error instanceof Error ? error.message : "There was an error signing in with Google. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handleGoogleError = () => {
    toast({
      title: "Google Login Error",
      description: "Google login was cancelled or failed.",
      variant: "destructive",
    });
  };

  return (
    <div
      className="fixed inset-0 flex items-center justify-center bg-cover bg-center overflow-hidden"
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* চাইলে Header absolute করে দিতে পারো */}
      {/* <Header className="absolute top-0 left-0 w-full" /> */}

      <div className="w-full max-w-md">
        <Card className="border-0 shadow-2xl bg-white/95 backdrop-blur-sm rounded-2xl overflow-hidden">
          <div className="bg-gradient-to-r from-teal-500 to-green-600 px-8 py-8 text-center">
            <Link href="/" className="inline-flex items-center justify-center">
              <div className="w-16 h-16 bg-white rounded-2xl mb-4 flex items-center justify-center">
                <img
                  src={websiteLogo}
                  alt="DTR Consultation Logo"
                  className="h-12 sm:h-10 md:h-12 lg:h-16 w-auto cursor-pointer"
                />
              </div>
            </Link>
            <h1 className="text-2xl font-bold text-white mb-2">
              DTR Consultation
            </h1>
            <p className="text-teal-100 text-sm">
              Your Gateway to Global Education
            </p>
          </div>

          <CardContent className="px-8 py-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <Label
                  htmlFor="username"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Username
                </Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="username"
                    name="username"
                    type="text"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder="Enter your username"
                    required
                    className="pl-10 h-12 border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <Label
                  htmlFor="password"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Password
                </Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Enter your password"
                    required
                    className="pl-10 pr-12 h-12 border-gray-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-5 w-5" />
                    ) : (
                      <Eye className="h-5 w-5" />
                    )}
                  </button>
                </div>
              </div>

              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-gradient-to-r from-teal-500 to-green-600 hover:from-teal-600 hover:to-green-700 text-white font-medium py-3 h-12 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {isLoading ? (
                  <div className="flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                    Signing in...
                  </div>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>

            {/* Divider */}
            <div className="mt-6 mb-6">
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">
                    Or continue with
                  </span>
                </div>
              </div>
            </div>

            {/* Google Sign In Button */}
            <div className="w-full">
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                size="large"
                width={384}
                text="signin_with"
                shape="rectangular"
                theme="outline"
              />
            </div>

            <div className="mt-6 text-center">
              <span
                className="text-gray-600"
                style={{
                  fontFamily:
                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                Don't have an account?{" "}
              </span>
              <Link
                href="/register"
                className="text-teal-600 hover:text-teal-700 font-medium transition-colors duration-200"
                style={{
                  fontFamily:
                    "Gotham Narrow A, Gotham Narrow B, Oswald, Work Sans, sans-serif",
                }}
              >
                Create Account
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <GoogleOAuthProvider clientId={clientId}>
      <LoginForm />
    </GoogleOAuthProvider>
  );
}
