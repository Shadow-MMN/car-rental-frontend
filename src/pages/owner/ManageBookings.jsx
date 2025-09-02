import { useEffect, useState } from "react";
import Title from "../../components/owner/Title";
import { formatDate } from "../../utils/formatDate";
import { useAppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const ManageBookings = () => {
  const { currency, axios } = useAppContext();
  const headings = ["Car", "Date Range", "Total", "Payment", "Actions"];
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchOwnerBookings = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("api/bookings/owner");
      data.success ? setBookings(data.bookings) : toast.error(data.message);
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || error.message || "Something went wrong"
      );
    } finally {
      setLoading(false);
    }
  };

  const changeBookingStatus = async (bookingId, status) => {
    try {
      const { data } = await axios.post("api/bookings/change-status", {
        bookingId,
        status,
      });
      if (data.success) {
        toast.success(data.message);
        fetchOwnerBookings();
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message || error.message || "Something went wrong"
      );
    }
  };

  useEffect(() => {
    fetchOwnerBookings();
  }, []);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Bookings"
        subTitle="Track all customer bookings, approve or cancel requests, and manage booking statuses"
      />
      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500 border-b border-borderColor">
            <tr>
              {headings.map((heading, index) => (
                <th
                  key={index}
                  className={`p-3 font-medium ${
                    heading === "Date Range" || heading === "Payment"
                      ? "max-md:hidden"
                      : ""
                  }`}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(4)].map((_, index) => (
                <tr
                  key={index}
                  className="border-t border-borderColor animate-pulse"
                >
                  <td className="p-3 flex items-center gap-3">
                    <div className="size-12 bg-gray-200 rounded-md" />
                    <div className="h-4 w-24 bg-gray-200 rounded max-md:hidden" />
                  </td>
                  <td className="p-3 max-md:hidden">
                    <div className="h-4 w-32 bg-gray-200 rounded" />
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                  </td>
                  <td className="p-3 max-md:hidden">
                    <div className="h-4 w-16 bg-gray-200 rounded" />
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-20 bg-gray-200 rounded" />
                  </td>
                </tr>
              ))
            ) : bookings.length > 0 ? (
              bookings.map((booking, index) => (
                <tr
                  key={index}
                  className="border-t border-borderColor text-gray-500"
                >
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={booking.car.image}
                      alt=""
                      className="size-12 aspect-square rounded-md object-cover"
                    />
                    <p className="font-medium max-md:hidden">
                      {booking.car.brand} {booking.car.model}
                    </p>
                  </td>
                  <td className="p-3 max-md:hidden">
                    {formatDate(booking.pickupDate.split("T")[0])} to{" "}
                    {formatDate(booking.returnDate.split("T")[0])}
                  </td>
                  <td className="p-3">
                    {currency} {booking.price}
                  </td>
                  <td className="p-3 max-md:hidden">
                    <span className="bg-gray-100 px-3 py-1 rounded-full text-xs">
                      offline
                    </span>
                  </td>
                  <td className="p-3">
                    {booking.status === "pending" ? (
                      <select
                        onChange={(e) =>
                          changeBookingStatus(booking._id, e.target.value)
                        }
                        value={booking.status}
                        className="px-2 py-1.5 mt-1 text-gray-500 border border-borderColor rounded-md outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="cancelled">Cancelled</option>
                        <option value="confirmed">Confirmed</option>
                      </select>
                    ) : (
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-500 "
                            : "bg-red-100 text-red-500"
                        }`}
                      >
                        {booking.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={headings.length}
                  className="text-center text-xl py-6 text-gray-500"
                >
                  No bookings found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageBookings;
