import { useEffect, useState } from "react";
import { assets } from "../../assets/assets";
import Title from "../../components/owner/Title";
import { useAppContext } from "../../context/AppContext";
import { toast } from "react-toastify";

const ManageCars = () => {
  const { isOwner, axios, currency } = useAppContext();

  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  const headings = ["Car", "Category", "Price", "Status", "Actions"];

  const fetchOwnersCars = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/owner/cars");
      if (data.success) {
        setCars(data.cars);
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

  const toggleAvailability = async (carId) => {
    try {
      const { data } = await axios.post("/api/owner/toggle-car", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnersCars();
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

  const deleteCar = async (carId) => {
    try {
      const confirm = window.confirm(
        "Are you sure you want to delete this car?"
      );
      if (!confirm) return null;
      const { data } = await axios.post("/api/owner/delete-car", { carId });
      if (data.success) {
        toast.success(data.message);
        fetchOwnersCars();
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
    if (isOwner) {
      fetchOwnersCars();
    }
  }, [isOwner]);

  return (
    <div className="px-4 pt-10 md:px-10 w-full">
      <Title
        title="Manage Cars"
        subTitle="View all listed cars, update their details, or remove them from the booking platform"
      />
      <div className="max-w-3xl w-full rounded-md overflow-hidden border border-borderColor mt-6">
        <table className="w-full border-collapse text-left text-sm text-gray-600">
          <thead className="text-gray-500 border-b border-borderColor">
            <tr>
              {headings.map((heading, index) => (
                <th
                  key={index}
                  className={`p-3 font-medium ${
                    heading === "Category" || heading === "Status"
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
              // Skeleton Rows
              [...Array(4)].map((_, index) => (
                <tr
                  key={index}
                  className="border-t border-borderColor animate-pulse"
                >
                  <td className="p-3 flex items-center gap-3">
                    <div className="size-12 rounded-md bg-gray-200" />
                    <div>
                      <div className="h-4 w-24 bg-gray-200 rounded mb-1" />
                      <div className="h-3 w-16 bg-gray-200 rounded" />
                    </div>
                  </td>
                  <td className="p-3 max-md:hidden">
                    <div className="h-4 w-20 bg-gray-200 rounded" />
                  </td>
                  <td className="p-3">
                    <div className="h-4 w-14 bg-gray-200 rounded" />
                  </td>
                  <td className="p-3 max-md:hidden">
                    <div className="h-5 w-24 bg-gray-200 rounded-full" />
                  </td>
                  <td className="flex items-center gap-2 p-3">
                    <div className="h-5 w-5 bg-gray-200 rounded" />
                    <div className="h-5 w-5 bg-gray-200 rounded" />
                  </td>
                </tr>
              ))
            ) : cars.length > 0 ? (
              cars.map((car, index) => (
                <tr key={index} className="border-t border-borderColor">
                  <td className="p-3 flex items-center gap-3">
                    <img
                      src={car.image}
                      className="size-12 aspect-square rounded-md object-cover"
                      alt=""
                    />
                    <div>
                      <p className="font-medium">
                        {car.brand} {car.model}
                      </p>
                      <p className="text-xs text-gray-500">
                        {car.seating_capacity} • {car.transmission}
                      </p>
                    </div>
                  </td>
                  <td className="p-3 max-md:hidden">{car.category}</td>
                  <td className="p-3">
                    {currency}
                    {car.pricePerDay}/day
                  </td>
                  <td className="p-3 max-md:hidden">
                    <span
                      className={`px-3 py-1 text-xs rounded-full ${
                        car.isAvailable
                          ? "bg-green-100 text-green-500"
                          : "bg-red-100 text-red-500"
                      }`}
                    >
                      {car.isAvailable ? "Available" : "Unavailable"}
                    </span>
                  </td>
                  <td className="flex items-center gap-2 p-3">
                    <img
                      onClick={() => toggleAvailability(car._id)}
                      src={
                        car.isAvailable
                          ? assets.eye_close_icon
                          : assets.eye_icon
                      }
                      alt=""
                      className="cursor-pointer"
                    />
                    <img
                      onClick={() => deleteCar(car._id)}
                      src={assets.delete_icon}
                      alt=""
                      className="cursor-pointer"
                    />
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={headings.length}
                  className="p-6 text-xl text-center text-gray-400"
                >
                  No car found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageCars;
