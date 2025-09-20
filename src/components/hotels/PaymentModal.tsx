
import { useState } from "react";
import { format } from "date-fns";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { IndianRupee, CreditCard, User, Calendar, Users, CheckCircle2 } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

interface PaymentModalProps {
  hotel: any;
  checkIn?: Date;
  checkOut?: Date;
  guests: number;
  totalAmount: number;
  onClose: () => void;
}

const PaymentModal = ({ hotel, checkIn, checkOut, guests, totalAmount, onClose }: PaymentModalProps) => {
  const { toast } = useToast();
  const [paymentMethod, setPaymentMethod] = useState<"credit-card" | "upi" | "netbanking">("credit-card");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [cardDetails, setCardDetails] = useState({
    cardNumber: "",
    cardHolder: "",
    expiryDate: "",
    cvv: ""
  });

  const [upiDetails, setUpiDetails] = useState({
    upiId: ""
  });

  const [netBankingDetails, setNetBankingDetails] = useState({
    bank: "sbi"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      
      toast({
        title: "Booking Successful!",
        description: `Your booking at ${hotel.name} has been confirmed.`,
        duration: 5000,
      });
      
      // Close modal after showing success for a moment
      setTimeout(() => {
        onClose();
      }, 2000);
    }, 2000);
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="text-2xl">
            {success ? "Booking Confirmed!" : "Complete Your Booking"}
          </DialogTitle>
        </DialogHeader>
        
        {success ? (
          <div className="py-10 flex flex-col items-center justify-center text-center">
            <div className="rounded-full bg-green-100 p-3 mb-4">
              <CheckCircle2 className="h-10 w-10 text-green-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">Thank You for Your Booking!</h3>
            <p className="text-gray-600 mb-6">
              Your reservation at {hotel.name} has been confirmed. A confirmation email has been sent to your email address.
            </p>
            <div className="bg-gray-50 rounded-lg p-4 mb-6 w-full max-w-md">
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Booking Reference:</span>
                <span className="font-semibold">BK{Math.floor(Math.random() * 10000).toString().padStart(5, '0')}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Check-in:</span>
                <span>{checkIn ? format(checkIn, "PPP") : "Not specified"}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span className="text-gray-600">Check-out:</span>
                <span>{checkOut ? format(checkOut, "PPP") : "Not specified"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Paid:</span>
                <span className="font-semibold">₹{totalAmount}</span>
              </div>
            </div>
            <Button onClick={onClose}>Close</Button>
          </div>
        ) : (
          <>
            <div className="flex flex-col space-y-4 mb-4">
              <div className="flex items-center space-x-2">
                <div className="flex-shrink-0 bg-gray-100 rounded-full p-2">
                  <User className="h-5 w-5 text-gray-600" />
                </div>
                <div>
                  <h4 className="font-medium">{hotel.name}</h4>
                  <p className="text-sm text-gray-500">{hotel.location}</p>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div className="text-sm">
                    <p className="text-gray-600">Check-in</p>
                    <p className="font-semibold">{checkIn ? format(checkIn, "PP") : "Not selected"}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div className="text-sm">
                    <p className="text-gray-600">Check-out</p>
                    <p className="font-semibold">{checkOut ? format(checkOut, "PP") : "Not selected"}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Users className="h-4 w-4 text-gray-500" />
                <div className="text-sm">
                  <p className="text-gray-600">Guests</p>
                  <p className="font-semibold">{guests} {guests === 1 ? "Guest" : "Guests"}</p>
                </div>
              </div>
              
              <div className="border-t border-b py-3 mb-2">
                <div className="flex justify-between font-bold">
                  <span>Total Amount</span>
                  <div className="flex items-center">
                    <IndianRupee className="h-4 w-4 mr-1" />
                    <span>{totalAmount}</span>
                  </div>
                </div>
              </div>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="space-y-4">
                <Tabs value={paymentMethod} onValueChange={(value) => setPaymentMethod(value as any)}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="credit-card">Card</TabsTrigger>
                    <TabsTrigger value="upi">UPI</TabsTrigger>
                    <TabsTrigger value="netbanking">Net Banking</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="credit-card" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input 
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardDetails.cardNumber}
                        onChange={(e) => setCardDetails({...cardDetails, cardNumber: e.target.value})}
                        maxLength={19}
                        required
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="cardHolder">Cardholder Name</Label>
                      <Input 
                        id="cardHolder"
                        placeholder="John Doe"
                        value={cardDetails.cardHolder}
                        onChange={(e) => setCardDetails({...cardDetails, cardHolder: e.target.value})}
                        required
                      />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiryDate">Expiry Date</Label>
                        <Input 
                          id="expiryDate"
                          placeholder="MM/YY"
                          value={cardDetails.expiryDate}
                          onChange={(e) => setCardDetails({...cardDetails, expiryDate: e.target.value})}
                          maxLength={5}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input 
                          id="cvv"
                          type="password"
                          placeholder="123"
                          value={cardDetails.cvv}
                          onChange={(e) => setCardDetails({...cardDetails, cvv: e.target.value})}
                          maxLength={3}
                          required
                        />
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="upi" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="upiId">UPI ID</Label>
                      <Input 
                        id="upiId"
                        placeholder="username@upi"
                        value={upiDetails.upiId}
                        onChange={(e) => setUpiDetails({...upiDetails, upiId: e.target.value})}
                        required
                      />
                      <p className="text-sm text-gray-500">Enter your UPI ID (e.g. mobile@upi, name@bank)</p>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="netbanking" className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="bank">Select Bank</Label>
                      <select
                        id="bank"
                        className="w-full p-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-purple"
                        value={netBankingDetails.bank}
                        onChange={(e) => setNetBankingDetails({...netBankingDetails, bank: e.target.value})}
                        required
                      >
                        <option value="sbi">State Bank of India</option>
                        <option value="hdfc">HDFC Bank</option>
                        <option value="icici">ICICI Bank</option>
                        <option value="axis">Axis Bank</option>
                        <option value="kotak">Kotak Mahindra Bank</option>
                        <option value="bob">Bank of Baroda</option>
                        <option value="pnb">Punjab National Bank</option>
                        <option value="canara">Canara Bank</option>
                      </select>
                      <p className="text-sm text-gray-500">You will be redirected to your bank's website to complete the payment</p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
              
              <DialogFooter className="mt-6">
                <Button type="button" variant="outline" onClick={onClose}>
                  Cancel
                </Button>
                <Button 
                  type="submit" 
                  className="bg-brand-purple hover:bg-brand-purple-dark"
                  disabled={loading}
                >
                  {loading ? "Processing..." : "Pay & Confirm Booking"}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default PaymentModal;
