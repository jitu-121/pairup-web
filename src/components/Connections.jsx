import axios from "axios";
import { BASE_URL } from "../utils/constants";
import { useEffect } from "react";
import { connect, useDispatch, useSelector } from "react-redux";
import { addConnections } from "../utils/conectionSlice";

const Connections = () => {
  const connections = useSelector((store) => store.connections);
  const dispatch = useDispatch();
  const fetchConnections = async () => {
    try {
      const res = await axios.get(BASE_URL + "/user/connections", {
        withCredentials: true,
      });
      dispatch(addConnections(res.data.data));
    } catch (err) {
      // Handle Error Case
    }
  };

  useEffect(() => {
    fetchConnections();
  }, []);

  if (!connections) return;

  if (connections.length === 0) return <h1> No Connections Found</h1>;

  return (
    <div className="min-h-screen bg-gradient-to-b from-base-300 to-base-200 py-12">
      <h1 className="text-bold text-white text-4xl text-center mb-12 drop-shadow-lg">Connections</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto px-4">
        {connections.map((connection) => {
          const { _id, firstName, lastName, photoUrl, age, gender, about } =
            connection;

          return (
            <div
              key={_id}
              className="bg-gradient-to-br from-base-300 to-base-400 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300 flex flex-col"
            >
              {/* Image Container */}
              <div className="flex justify-center pt-6 pb-4 bg-gradient-to-b from-base-200 to-base-300">
                <img
                  alt="photo"
                  className="w-48 h-48 rounded-full object-cover border-4 border-base-100 shadow-lg"
                  src={photoUrl}
                />
              </div>

              {/* Content Container */}
              <div className="flex-1 px-6 py-6 flex flex-col justify-between">
                <div>
                  <h2 className="font-bold text-2xl text-white text-center mb-2">
                    {firstName + " " + lastName}
                  </h2>
                  {age && gender && (
                    <p className="text-center text-gray-300 text-sm mb-4 font-semibold">
                      {age} • {gender}
                    </p>
                  )}
                  <p className="text-gray-100 text-center text-sm leading-relaxed line-clamp-4 hover:line-clamp-none transition-all">
                    {about}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default Connections;
