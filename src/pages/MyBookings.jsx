import { useEffect, useState } from "react";
import { assets } from "../assets/assets";
import Title from "../components/Title";
import Loading from "../components/Loading";
import { formatDate } from "../utils/formatDate";
import { useAppContext } from "../context/AppContext";
import { toast } from "react-toastify";
const MyBookings = () => {
  const { axios, user, currency } = useAppContext();
  const [loading, setLoading] = useState(true);
  const [bookings, setBookings] = useState([]);
  const fetchMyBookings = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("/api/bookings/user");
      if (data.success) {
        setBookings(data.bookings);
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
    user && fetchMyBookings();
  }, [user]);

  if (loading) return <Loading />;
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 2xl:px-48 mt-16 text-sm max-w-7xl">
      <Title
        title="My Bookings"
        subTitle="Viewand manage your all car bookings"
        align="left"
      />
      {bookings.length < 1 ? (
        <div className="w-full min-h-[20vh] flex items-center justify-center">
          <p className="text-center text-4xl text-gray-400 mt-6">
            No bookings found
          </p>
        </div>
      ) : (
        <div>
          {bookings.map((booking, index) => (
            <div
              key={booking._id}
              className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 border border-borderColor rounded-lg mt-5 first:mt-12"
            >
              {/*Car Image + Info */}
              <div className="md:col-span-1">
                <div className="rounded-md overflow-hidden mb-3">
                  <img
                    src={booking.car.image}
                    alt=""
                    className="w-full h-auto aspect-video object-cover"
                  />
                </div>
                <p className="text-lg font-medium mt-2">
                  {booking.car.brand} {booking.car.model}
                </p>
                <p className="text-gray-500">
                  {booking.car.year} • {booking.car.category} •{" "}
                  {booking.car.location}
                </p>
              </div>
              {/*Booking Info */}
              <div className="md:col-span-1">
                <div className="flex items-center gap-2">
                  <p className="px-3 py-1.5 bg-light rounded">
                    Booking #{index + 1}
                  </p>
                  <p
                    className={`px-3 py-1 text-xs rounded-full ${
                      booking.status === "confirmed"
                        ? "bg-green-400/15 text-green-600"
                        : "bg-red-400/15 text-red-600"
                    }`}
                  >
                    {booking.status}
                  </p>
                </div>
                <div className="flex items-start gap-2 mt-3">
                  <img
                    src={assets.calendar_icon_colored}
                    alt="Calendar icon"
                    className="size-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500">Rental Period</p>
                    <p>
                      {formatDate(booking.pickupDate.split("T")[0])} to{" "}
                      {formatDate(booking.returnDate.split("T")[0])}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2 mt-3">
                  <img
                    src={assets.location_icon_colored}
                    alt="Calendar icon"
                    className="size-4 mt-1"
                  />
                  <div>
                    <p className="text-gray-500">Pick-up Location</p>
                    <p>{booking.car.location}</p>
                  </div>
                </div>
              </div>
              {/*Price */}
              <div className="md:col-span-1 flex flex-col justify-between gap-6">
                <div className="text-sm text-gray-500 text-center md:text-right">
                  <p>Total Price</p>
                  <h1 className="text-2xl font-semibold text-primary">
                    {currency}
                    {booking.price}
                  </h1>
                  <p>
                    Booked on {formatDate(booking?.createdAt.split("T")[0])}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
