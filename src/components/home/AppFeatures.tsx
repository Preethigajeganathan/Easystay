
import { Search, CheckCircle, TrendingUp, Shield } from "lucide-react";

const features = [
  {
    icon: Search,
    title: "Easy Search & Filtering",
    description: "Find your perfect hotel with powerful search filters for location, price, and amenities."
  },
  {
    icon: CheckCircle,
    title: "Verified Reviews",
    description: "Read genuine reviews from real guests to make informed booking decisions."
  },
  {
    icon: TrendingUp,
    title: "AI Recommendations",
    description: "Get personalized hotel suggestions based on your preferences and booking history."
  },
  {
    icon: Shield,
    title: "Secure Bookings",
    description: "Book with confidence knowing your payment and personal information are secure."
  }
];

const AppFeatures = () => {
  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Why Choose EasyStay</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We're dedicated to making your hotel booking experience seamless and enjoyable from start to finish
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center p-6 rounded-lg hover:bg-gray-50 transition-colors duration-300">
              <div className="mx-auto w-16 h-16 bg-brand-purple-light rounded-full flex items-center justify-center mb-4">
                <feature.icon className="h-8 w-8 text-brand-purple" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-brand-purple to-brand-purple-dark text-white rounded-xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="mb-6 md:mb-0 md:max-w-lg">
              <h3 className="text-2xl font-bold mb-4">Join Our Rewards Program</h3>
              <p className="text-white/90">
                Earn points with every booking and enjoy exclusive benefits, including room upgrades, early check-in, and special discounts.
              </p>
            </div>
            <div>
              <button className="bg-white text-brand-purple hover:bg-gray-100 font-medium py-3 px-6 rounded-lg transition-colors duration-300">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppFeatures;
