import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useAuthState } from "@/hooks/useAuth";
import { Eye, EyeOff, User, Lock, GraduationCap } from "lucide-react";
import Header from "@/components/header";

export default function Login() {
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

      // Redirect based on user role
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

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-green-100 via-teal-50 to-green-200 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          {/* Educational Illustration */}
          <div className="mb-8 relative">
            <div className="w-80 h-80 mx-auto relative">
              {/* Background Elements */}
              <div className="absolute top-8 left-8 w-6 h-6 bg-green-300 rounded-full opacity-60"></div>
              <div className="absolute top-16 right-12 w-4 h-4 bg-teal-400 rounded-full opacity-50"></div>
              <div className="absolute bottom-16 left-6 w-5 h-5 bg-green-400 rounded-full opacity-70"></div>
              
              {/* Math symbols */}
              <div className="absolute top-4 left-20 text-2xl text-green-600 opacity-60">f(x)</div>
              <div className="absolute top-12 right-8 text-lg text-teal-600 opacity-50">π</div>
              <div className="absolute bottom-8 right-16 text-xl text-green-600 opacity-60">√</div>
              
              {/* Student illustration */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-32 h-32 mx-auto mb-4 bg-gradient-to-br from-green-400 to-teal-500 rounded-full flex items-center justify-center">
                    <GraduationCap className="h-16 w-16 text-white" />
                  </div>
                  <div className="w-24 h-16 mx-auto bg-white rounded-lg shadow-lg flex items-center justify-center">
                    <div className="text-xs text-gray-600 font-mono">
                      <div>Study</div>
                      <div>Progress</div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Clock */}
              <div className="absolute top-2 left-2 w-8 h-8 bg-white rounded-full shadow-sm flex items-center justify-center">
                <div className="w-1 h-3 bg-gray-400 rounded-full"></div>
              </div>
              
              {/* Book stack */}
              <div className="absolute bottom-4 left-4 space-y-1">
                <div className="w-12 h-2 bg-green-500 rounded"></div>
                <div className="w-10 h-2 bg-teal-500 rounded"></div>
                <div className="w-8 h-2 bg-green-400 rounded"></div>
              </div>
            </div>
          </div>
          
          <h1 className="text-4xl font-bold text-gray-800 mb-4">DTR Consultation Hub</h1>
          <p className="text-lg text-gray-600 leading-relaxed">
            Unleash Your Academic Success with DTR Consultation's Excellence Platform
          </p>
          
          {/* Progress dots */}
          <div className="flex justify-center space-x-2 mt-8">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
            <div className="w-3 h-3 bg-gray-300 rounded-full"></div>
          </div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-white">
        <div className="w-full max-w-md">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center mb-6">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-green-600 rounded-lg flex items-center justify-center">
                  <GraduationCap className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                    DTR HUB
                  </h2>
                </div>
              </div>
            </div>
          </div>

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <Label htmlFor="username" className="block text-sm font-medium text-gray-600 mb-2">
                Username or email
              </Label>
              <Input
                id="username"
                name="username"
                type="text"
                value={formData.username}
                onChange={handleChange}
                placeholder="johnsmith007"
                required
                className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-gray-50"
              />
            </div>

            <div>
              <Label htmlFor="password" className="block text-sm font-medium text-gray-600 mb-2">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••••"
                  required
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent bg-gray-50 pr-12"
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
              <div className="text-right mt-2">
                <Link href="#" className="text-sm text-teal-600 hover:text-teal-700">
                  Forgot password?
                </Link>
              </div>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign in"
              )}
            </Button>

            <div className="text-center">
              <span className="text-gray-500">or</span>
            </div>

            <Button
              type="button"
              variant="outline"
              className="w-full border border-gray-200 py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors duration-200"
            >
              <div className="flex items-center justify-center space-x-2">
                <div className="w-5 h-5 bg-gradient-to-r from-blue-500 via-red-500 to-yellow-500 rounded-full"></div>
                <span className="text-gray-700">Sign in with Google</span>
              </div>
            </Button>

            <div className="text-center mt-6">
              <span className="text-gray-600">Are you new? </span>
              <Link href="/register" className="text-teal-600 hover:text-teal-700 font-medium">
                Create an Account
              </Link>
            </div>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-teal-50 rounded-lg border border-teal-100">
            <p className="text-sm text-teal-800 mb-2 font-medium">
              Demo Credentials:
            </p>
            <div className="text-xs text-teal-700 space-y-1">
              <div>
                <strong>Admin:</strong> username: admin, password: admin123
              </div>
              <div>
                <strong>User:</strong> username: emon, password: P@ssw0rd
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
