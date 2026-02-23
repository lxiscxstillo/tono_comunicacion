export default function Home() {
  const events = [
    {
      id: 1,
      date: "TODAY",
      time: "17:00",
      dateRange: null,
      title: "Bergen International Film Festival",
      description: "Films from all over the world gather all film enthusiasts for unique moments at the Bergen International Film Festival.",
      backgroundColor: "bg-blue-100",
      buttonStyle: "text",
    },
    {
      id: 2,
      date: "22 - 31 OCT",
      time: "10:00",
      dateRange: null,
      title: "Wool week",
      description: "ULLVEKA 2021 will be held for the eighth time in the period 22 - 31 October 2021, and will take place in the entire Bergen region.",
      backgroundColor: "bg-pink-100",
      buttonStyle: "dark",
    },
    {
      id: 3,
      date: "22 - 31 OCT",
      time: "19:00",
      dateRange: null,
      title: "Light park at Bergenhus Fortress",
      description: "LUMAGICA - a magical experience for young and old at Bergenhus Fortress, 12 November to 19 December 2021.",
      backgroundColor: "bg-orange-100",
      buttonStyle: "text",
    },
    {
      id: 4,
      date: "13 - 31 DEC",
      time: "10:00",
      dateRange: null,
      title: "Gingerbread City 2021",
      description: "The world's largest Gingerbread Town can be found in the Xhibition shopping center, right in the center of Bergen",
      backgroundColor: "bg-green-100",
      buttonStyle: "text",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4 font-[var(--font-poppins)]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-left pl-4">
          Events
        </h1>

        <div className="space-y-6">
          {events.map((event) => (
            <div
              key={event.id}
              className="flex items-center bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow overflow-hidden"
            >
              {/* Date Box */}
              <div
                className={`${event.backgroundColor} flex flex-col items-center justify-center min-w-[120px] w-32 py-6 px-4`}
              >
                <span className="text-xs font-semibold text-gray-700 tracking-wide">
                  {event.date}
                </span>
                <span className="text-2xl font-bold text-gray-900 mt-1">
                  {event.time}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1 px-6 py-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {event.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {event.description}
                </p>
              </div>

              {/* Button */}
              <div className="px-6 py-6">
                {event.buttonStyle === "dark" ? (
                  <button className="bg-black text-white px-6 py-2 rounded-lg font-medium text-sm hover:bg-gray-800 transition-colors whitespace-nowrap">
                    + Add to calendar
                  </button>
                ) : (
                  <button className="text-gray-900 px-6 py-2 rounded-lg font-medium text-sm hover:text-gray-700 transition-colors whitespace-nowrap">
                    + Add to calendar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
