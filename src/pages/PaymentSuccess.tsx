import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, XCircle, Loader2, Home, ArrowLeft } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { getApiUrl } from "@/lib/api-client";

type PaymentStatus = "loading" | "successful" | "failed";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [status, setStatus] = useState<PaymentStatus>("loading");
  const [message, setMessage] = useState("");

  const transactionId = searchParams.get("transaction_id");

  useEffect(() => {
    const verifyPayment = async () => {
      if (!transactionId) {
        setStatus("failed");
        setMessage("Transaction ID not found in URL.");
        return;
      }

      try {
        const token = localStorage.getItem("authToken");
        const response = await fetch(
          getApiUrl(`/payments/verify?transaction_id=${transactionId}`),
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
              ...(token && { Authorization: `Bearer ${token}` }),
            },
          }
        );

        const data = await response.json();

        if (response.ok && data.status === "successful") {
          setStatus("successful");
          setMessage("Your payment was processed successfully!");
        } else {
          setStatus("failed");
          setMessage(data.message || "Payment was not confirmed. Please try again.");
        }
      } catch (error) {
        console.error("Error verifying payment:", error);
        setStatus("failed");
        setMessage("Error verifying payment. Please try again later.");
      }
    };

    verifyPayment();
  }, [transactionId]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-lg mx-auto px-4 py-20">
        <Card className="border-border/50 text-center">
          <CardHeader className="pb-4">
            {status === "loading" && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Loader2 className="h-10 w-10 text-primary animate-spin" />
                </div>
                <CardTitle className="text-2xl">Verifying Payment...</CardTitle>
              </div>
            )}

            {status === "successful" && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-primary/20 flex items-center justify-center animate-in zoom-in-50 duration-300">
                  <CheckCircle2 className="h-12 w-12 text-primary" />
                </div>
                <CardTitle className="text-2xl text-primary">
                  Payment Confirmed!
                </CardTitle>
              </div>
            )}

            {status === "failed" && (
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-destructive/10 flex items-center justify-center animate-in zoom-in-50 duration-300">
                  <XCircle className="h-12 w-12 text-destructive" />
                </div>
                <CardTitle className="text-2xl text-destructive">
                  Payment Failed
                </CardTitle>
              </div>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            <p className="text-muted-foreground">{message}</p>

            {transactionId && status !== "loading" && (
              <div className="p-3 bg-muted/50 rounded-lg">
                <p className="text-xs text-muted-foreground mb-1">Transaction ID</p>
                <p className="font-mono text-sm font-medium break-all">{transactionId}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              {status === "failed" && (
                <Button
                  variant="outline"
                  onClick={() => navigate("/reservation")}
                  className="flex-1 gap-2"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Try Again
                </Button>
              )}
              <Button
                onClick={() => navigate("/")}
                className={`gap-2 ${status === "successful" ? "w-full" : "flex-1"}`}
              >
                <Home className="h-4 w-4" />
                Back to Home
              </Button>
            </div>

            {status === "successful" && (
              <p className="text-sm text-muted-foreground">
                You will receive a confirmation email shortly.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentSuccess;
