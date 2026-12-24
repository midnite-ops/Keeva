import { DayPicker } from "react-day-picker";
import { Calendar, Info, MapPin, Send, Stars, X } from "lucide-react";
import { useState } from "react";
import { formatDate } from "../../../utils/formatDate";

type DateType = "deliveryDate" | "returnDate";

interface CollabDetailsProp {
  nextStep: () => void;
  collabChange: (name: string, value: string) => void;
  closeCollab: React.Dispatch<React.SetStateAction<boolean>>;

  collab: {
    title: string;
    description: string;
    deliveryDate: string;
    returnDate: string;
    img: string;
    location: string;
  };
}
const CollabDetails = ({
  nextStep,
  collab,
  collabChange,
  closeCollab,
}: CollabDetailsProp) => {
  const deliveryDate = collab.deliveryDate
    ? new Date(collab.deliveryDate)
    : undefined;

  const returnDate = collab.returnDate
    ? new Date(collab.returnDate)
    : undefined;
  const [activeDate, setActiveDate] = useState<DateType>("deliveryDate");
  const getDaysApart = () => {
    if (!deliveryDate || !returnDate) return 0;

    const delivery = new Date(deliveryDate);
    const returning = new Date(returnDate);

    delivery.setHours(0, 0, 0, 0);
    returning.setHours(0, 0, 0, 0);

    return (returning.getTime() - delivery.getTime()) / 86400000;
  };
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const disabledDates =
    activeDate === "returnDate" && deliveryDate
      ? [
          { before: today },
          { before: deliveryDate },
          { after: new Date(deliveryDate.getTime() + 4 * 86400000) },
        ]
      : [{ before: today }];
  const locations = [
    "No. 14 Igweorie Street",
    "29 Waterworks road, Copycraft",
    "Ogoja Road opposite UBA Bank",
  ];
  const canProceed = () => {
    if(!collab.deliveryDate || !collab.returnDate ){
      return false
    }
    return true
  }
  console.log(canProceed())
  return (
    <>
      <header className="border-b border-gray-200 px-4 md:px-8 pb-5 relative">
        <div className=" flex items-center gap-2 mb-2">
          <div className="flex justify-center items-center size-9 rounded-xl">
            <Stars className="text-successText" size={20} />
          </div>
          <p className="gray-subtitle text-successText">jesse X phantom</p>
        </div>
        <div>
          <h2>Request a collaboration</h2>
          <p className="grayColor text-sm font-semibold mt-2">
            Ask Phantom to lend you a piece for your next look
          </p>
        </div>

        <div
          className="size-8 md:size-10 absolute top-0 right-10 border border-gray-400 rounded-full flex items-center justify-center cursor-pointer"
          onClick={() => closeCollab(false)}
        >
          <X className="grayColor" size={15} />
        </div>
      </header>

      <section className="flex p-4 md:px-8 gap-5 items-center md:items-start flex-col md:flex-row">
        <div className="flex-1 w-full p-0 md:pr-4">
          <div>
            <p className="font-semibold text-sm mb-2">
              <span className="text-successText mr-3">01</span>The Outfit
            </p>
            <div className="bg-gray-100 rounded-2xl p-3 mb-8 border border-gray-200 flex gap-2">
              <img
                src={collab.img}
                alt={collab.title}
                className="size-20 rounded-lg object-cover"
              />
              <div className="flex flex-col gap-1 mt-4">
                <h3 className="uppercase text-sm tracking-[0.2em] font-bold text-successText">
                  Phantom
                </h3>
                <p className="font-medium">{collab.title}</p>
                <p className="text-xs font-medium text-gray-500">Size M</p>
              </div>
            </div>
          </div>

          <div>
            <p className="font-semibold text-sm mb-2">Pickup Location</p>
            <div className="relative w-full">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-successText size-5 pointer-events-none" />

              <select
                name="location"
                value={collab.location}
                onChange={(e) => collabChange(e.target.name, e.target.value)}
                className="p-3 pl-10 rounded-xl border border-success w-full focus:outline-0 text-sm"
              >
                {locations.map((location) => (
                  <option key={location} value={location}>
                    {location}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <p className="font-semibold text-sm mb-2">
              Styling Options{" "}
              <span className="text-gray-500 font-normal">(optional)</span>
            </p>
            <textarea
              name="description"
              value={collab.description}
              onChange={(e) => collabChange(e.target.name, e.target.value)}
              placeholder="Additional information you might want to share"
              className="w-full border rounded-2xl  border-gray-200 p-4 text-sm"
              id=""
            ></textarea>
          </div>
        </div>

        <div className="flex-1 flex flex-col md:border-l  border-gray-200 md:pl-8  justify-end">
          <p className="font-semibold text-sm mb-2">
            {" "}
            <span className="text-successText mr-2">02</span> Delivery & return
          </p>
          <div className="flex flex-col md:flex-row gap-3 mb-5">
            <div
              className={`flex flex-1 items-start gap-3 mb-5  rounded-2xl p-4 border border-successText/30 cursor-pointer ${activeDate === "deliveryDate" ? "bg-successText/10 border-successText/30" : ""}`}
              onClick={() => setActiveDate("deliveryDate")}
            >
              <Calendar size={15} className="text-successText" />
              <div>
                <p className="grayColor text-sm ">Delivery Date</p>
                <p className="font-semibold text-sm">
                  {formatDate(deliveryDate) || "Select a date"}
                </p>
              </div>
            </div>

            <div
              className={`flex flex-1 items-start gap-3 mb-5  rounded-2xl p-4 border border-successText/30 cursor-pointer ${activeDate === "returnDate" ? "bg-successText/10 border-successText/30" : ""}`}
              onClick={() => setActiveDate("returnDate")}
            >
              <Calendar size={15} className="text-successText" />
              <div>
                <p className="grayColor text-sm ">Return Date</p>
                <p className="font-semibold text-sm">
                  {formatDate(returnDate) || "Select a date"}
                </p>
              </div>
            </div>
          </div>
          <DayPicker
            mode="single"
            selected={activeDate === "deliveryDate" ? deliveryDate : returnDate}
            onSelect={(date) =>
              collabChange(activeDate, date ? date.toISOString() : "")
            }
            disabled={disabledDates}
            className="w-full"
            classNames={{
              disabled: "text-gray-400",
              root: "w-full text-sm",
              month: "w-full",
              month_grid: "w-full table-fixed",

              month_caption:
                "relative flex items-center justify-center w-full pb-6 text-sm font-semibold",

              nav: "absolute inset-x-0 top-0 flex items-center justify-between pointer-events-none z-10",

              button_previous:
                "pointer-events-auto !text-gray-500 hover:!text-black",

              button_next:
                "pointer-events-auto !text-gray-500 hover:!text-black/50",

              day: "p-0 text-center",

              day_button:
                "!w-10 !h-10 !min-w-10 !p-0 !rounded-full flex items-center justify-center mx-auto text-sm",

              today: "font-bold text-purple-600",

              weekday: "text-gray-500 font-medium text-xs",
            }}
            modifiersClassNames={{
              selected: "!bg-successText !text-white !rounded-full",
            }}
          />

          {deliveryDate && returnDate && (
            <div className="flex items-center gap-2 text-xs font-semibold mt-5 text-gray-400">
              <Info size={15} />
              <p>{getDaysApart()} days interval</p>
            </div>
          )}
        </div>
      </section>

      <div className="mt-8 flex bg-gray-50 py-3 px-4 md:px-8 items-center justify-between gap-3">
        <p className="text-xs grayColor">Step into style</p>
        <button
          className="bg-successText text-xs md:text-base text-white py-3 px-6 rounded-xl font-semibold hover:bg-successText/95 transition-colors"
          onClick={() => {
            if(canProceed()){
              nextStep()
            }
          }}
        >
          Preview request
          <Send size={15} className="ml-2 inline-block" />
        </button>
      </div>
    </>
  );
};

export default CollabDetails;
