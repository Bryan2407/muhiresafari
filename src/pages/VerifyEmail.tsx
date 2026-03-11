import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { CheckCircle, XCircle, Loader2, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { getApiUrl } from "@/lib/api-client";

type VerificationStatus = "loading" | "success" | "error" | "invalid";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<VerificationStatus>("loading");
  const [message, setMessage] = useState("Verifying email...");

  useEffect(() => {
    const token = searchParams.get("token");

    if (!token) {
      setStatus("invalid");
      setMessage("Invalid or missing token");
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await fetch(getApiUrl(`/users/verify-email?token=${token}`));
        const data = await response.json();

        if (response.ok) {
          setStatus("success");
          setMessage(data.message || "Email verified successfully!");
        } else {
          setStatus("error");
          setMessage(data.message || "Error verifying email");
        }
      } catch (error) {
        setStatus("error");
        setMessage("Error connecting to server");
      }
    };

    verifyEmail();
  }, [searchParams]);

  const getIcon = () => {
    switch (status) {
      case "loading":
        return <Loader2 className="h-16 w-16 text-primary animate-spin" />;
      case "success":
        return <CheckCircle className="h-16 w-16 text-green-500" />;
      case "error":
      case "invalid":
        return <XCircle className="h-16 w-16 text-red-500" />;
    }
  };

  const getTitle = () => {
    switch (status) {
      case "loading":
        return "Verifying...";
      case "success":
        return "Email Verified!";
      case "error":
        return "Verification Error";
      case "invalid":
        return "Invalid Token";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="pt-8 pb-8 text-center space-y-6">
          <div className="flex justify-center">
            <div className="p-4 bg-muted rounded-full">
              {getIcon()}
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-foreground">{getTitle()}</h1>
            <p className="text-muted-foreground">{message}</p>
          </div>

          {status === "success" && (
            <div className="space-y-4">
              <div className="flex items-center justify-center gap-2 text-green-600 bg-green-50 dark:bg-green-950/30 p-3 rounded-lg">
                <Mail className="h-5 w-5" />
                <span className="text-sm">Your account is ready to use!</span>
              </div>
              <Button asChild className="w-full">
                <Link to="/login">Sign In</Link>
              </Button>
            </div>
          )}

          {(status === "error" || status === "invalid") && (
            <div className="space-y-3">
              <Button asChild variant="outline" className="w-full">
                <Link to="/register">Create New Account</Link>
              </Button>
              <Button asChild variant="ghost" className="w-full">
                <Link to="/">Back to Home</Link>
              </Button>
            </div>
          )}

          {status === "loading" && (
            <p className="text-sm text-muted-foreground">
              Please wait while we verify your email...
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default VerifyEmail;
