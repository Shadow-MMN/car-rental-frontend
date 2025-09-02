import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import Title from "../../components/owner/Title";
import { formatDate } from "../../utils/formatDate";
import { useAppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const Dashboard = () => {
  const { axios, isOwner, currency } = useAppContext();
  const [data, setData] = useState({
    totalCars: 0,
    totalBookings: 0,
    pendingBookings: 0,
    completedBookings: 0,
    recentBookings: [],
    monthlyRevenue: 0,
  });
  const [loading, setLoading] = useState(true);

  const dashboardCars = [
    { title: "Total Cars", value: data.totalCars, icon: assets.carIconColored },
    {
      title: "Total Bookings",
      value: data.totalBookings,
      icon: assets.listIconColored,
    },
    {
      title: "Pending",
      value: data.pendingBookings,
      icon: assets.cautionIconColored,
    },
    {
      title: "Confirmed",
      value: data.completedBookings,
      icon: assets.listIconColored,
    },
  ];

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/owner/dashboard");
      if (data.success) {
        setData(data.dashboardData);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || error.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOwner) {
      fetchDashboardData();
    }
  }, [isOwner]);

  return (
    <div className="px-4 pt-10 md:px-10 flex-1">
      <Title
        title="Admin Dashboard"
        subTitle="Monitor overall platform performance including total cars, bookings, revenue, and recent activities "
      />

      {/* Dashboard Cards */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 my-8 max-w-3xl">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => (
              <div
                key={i}
                className="animate-pulse flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor"
              >
                <div>
                  <div className="h-3 w-16 bg-gray-300 rounded mb-2"></div>
                  <div className="h-5 w-12 bg-gray-300 rounded"></div>
                </div>
                <div className="h-10 w-10 rounded-full bg-gray-300"></div>
              </div>
            ))
          : dashboardCars.map((card, index) => (
              <div
                className="flex gap-2 items-center justify-between p-4 rounded-md border border-borderColor"
                key={index}
              >
                <div>
                  <h1 className="text-xs text-gray-500">{card.title}</h1>
                  <p className="text-lg font-semibold">{card.value}</p>
                </div>
                <div className="flex items-center justify-center size-10 rounded-full bg-primary/10">
                  <img src={card.icon} alt="" className="size-4" />
                </div>
              </div>
            ))}
      </div>

      <div className="flex flex-wrap items-start gap-6 mb-8 w-full">
        {/* Recent Bookings */}
        <div className="p-4 md:p-6 border border-borderColor rounded-md max-w-lg w-full">
          <h1 className="text-lg font-medium">Recent Bookings</h1>
          <p className="text-gray-500">Latest customer bookings</p>

          {loading ? (
            <div className="mt-4 space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="animate-pulse flex justify-between">
                  <div className="flex gap-2">
                    <div className="h-12 w-12 bg-gray-300 rounded-full"></div>
                    <div>
                      <div className="h-4 w-28 bg-gray-300 rounded mb-2"></div>
                      <div className="h-3 w-20 bg-gray-300 rounded"></div>
                    </div>
                  </div>
                  <div className="h-6 w-16 bg-gray-300 rounded"></div>
                </div>
              ))}
            </div>
          ) : data.recentBookings.length > 0 ? (
            data.recentBookings.map((booking, index) => (
              <div
                key={index}
                className="mt-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <div className="hidden md:flex items-center justify-center size-12 rounded-full bg-primary/10">
                    <img
                      src={assets.listIconColored}
                      className="size-5"
                      alt=""
                    />
                  </div>
                  <div>
                    <p>
                      {booking.car.brand} {booking.car.model}
                    </p>
                    <p className="text-sm text-gray-500">
                      {formatDate(booking.createdAt.split("T")[0])}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 font-medium">
                  <p className="text-sm text-gray-500">
                    {currency}
                    {booking.price}
                  </p>
                  <p className="px-3 py-0.5 border border-borderColor rounded-full text-sm">
                    {booking.status}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <div className="w-full min-h-[10vh] flex items-center justify-center">
              <p className="text-center text-xl text-gray-400 mt-6">
                No recent bookings found
              </p>
            </div>
          )}
        </div>

        {/* Monthly Revenue */}
        <div className="p-4 md:p-6 mb-6 border border-borderColor rounded-md w-full md:max-w-xs">
          <h1 className="text-lg font-medium">Monthly Revenue</h1>
          <p className="text-gray-500">Revenue for current month</p>

          {loading ? (
            <div className="h-8 w-24 bg-gray-300 rounded mt-6 animate-pulse"></div>
          ) : (
            <p className="text-3xl mt-6 font-semibold text-primary">
              {currency}
              {data.monthlyRevenue}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
