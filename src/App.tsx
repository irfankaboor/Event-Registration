import { useState, type FormEvent } from "react";

type RegistrationField = {
  id: string;
  label: string;
  type: "text" | "email" | "tel";
  className: string;
  autoComplete?: string;
};

const registrationFields: RegistrationField[] = [
  {
    id: "full-name",
    label: "Full Name",
    type: "text",
    className:
      "absolute top-96 left-[253px] w-[400px] h-[45px] rounded-lg border border-solid border-gray-300 bg-white px-4 text-center [font-family:'Roboto_Mono-Regular',Helvetica] text-base font-normal text-black placeholder:text-black placeholder:opacity-100",
    autoComplete: "name",
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    className:
      "absolute top-96 left-[704px] w-[400px] h-[45px] rounded-lg border border-solid border-[#d9d9d9] bg-white px-4 text-center [font-family:'Roboto_Mono-Regular',Helvetica] text-base font-normal text-black placeholder:text-black placeholder:opacity-100",
    autoComplete: "email",
  },
  {
    id: "phone-number",
    label: "Phone Number",
    type: "tel",
    className:
      "absolute top-[489px] left-[250px] w-[400px] h-[45px] rounded-lg border border-solid border-[#d9d9d9] bg-white px-4 text-center [font-family:'Roboto_Mono-Regular',Helvetica] text-base font-normal text-black placeholder:text-black placeholder:opacity-100",
    autoComplete: "tel",
  },
];

const eventOptions = [
  { value: "", label: "Select Event" },
  { value: "design-workshop", label: "Design Workshop" },
  { value: "technology-conference", label: "Technology Conference" },
  { value: "community-meetup", label: "Community Meetup" },
];

const dateOptions = [
  { value: "", label: "Select Date" },
  { value: "2025-06-15", label: "June 15, 2025" },
  { value: "2025-07-20", label: "July 20, 2025" },
  { value: "2025-08-10", label: "August 10, 2025" },
];

export const Wireframe = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="relative min-h-[1024px] min-w-[1440px] bg-white">
      <h1 className="absolute left-[480px] top-[58px] [font-family:'Roboto_Mono-Bold',Helvetica] text-[32px] font-bold leading-[normal] tracking-[0] text-black">
        Event Registration
      </h1>
      <form
        aria-labelledby="registration-heading"
        className="absolute left-[233px] top-[308px] h-[450px] w-[900px] rounded-2xl bg-[#f11616]"
        onSubmit={handleSubmit}
      >
        <h2
          id="registration-heading"
          className="absolute left-[60px] top-[15px] [font-family:'Roboto_Mono-Bold',Helvetica] text-2xl font-bold leading-[normal] tracking-[0] text-white"
        >
          Register for the Event
        </h2>
        {registrationFields.map((field) => (
          <div key={field.id}>
            <label className="sr-only" htmlFor={field.id}>
              {field.label}
            </label>
            <input
              id={field.id}
              name={field.id}
              type={field.type}
              required
              autoComplete={field.autoComplete}
              placeholder={field.label}
              className={field.className}
            />
          </div>
        ))}

        <div>
          <label className="sr-only" htmlFor="event">
            Select Event
          </label>
          <select
            id="event"
            name="event"
            required
            defaultValue=""
            className="absolute left-[710px] top-[489px] h-[45px] w-[400px] rounded-lg border border-solid border-[#d9d9d9] bg-white px-4 text-center [font-family:'Roboto_Mono-Regular',Helvetica] text-base font-normal text-black"
          >
            {eventOptions.map((option) => (
              <option
                key={option.value || "event-placeholder"}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="sr-only" htmlFor="date">
            Select Date
          </label>
          <select
            id="date"
            name="date"
            required
            defaultValue=""
            className="absolute left-[453px] top-[589px] h-[45px] w-[400px] rotate-[-0.31deg] rounded-lg border border-solid border-[#d9d9d9] bg-white px-4 text-center [font-family:'Roboto_Mono-Regular',Helvetica] text-base font-normal text-black"
          >
            {dateOptions.map((option) => (
              <option
                key={option.value || "date-placeholder"}
                value={option.value}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>
        <button
          type="submit"
          className="absolute left-[464px] top-[676px] h-[50px] w-[400px] rounded-lg bg-[#6c3aed] [font-family:'Roboto_Mono-Bold',Helvetica] text-xl font-bold leading-[normal] tracking-[0] text-white transition-colors hover:bg-[#5b2fd0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Register Now
        </button>
        <p aria-live="polite" className="sr-only">
          {submitted ? "Your registration has been submitted." : ""}
        </p>
      </form>
    </main>
  );
};

export default Wireframe;