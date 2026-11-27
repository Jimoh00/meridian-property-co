import DirectionalButton from "./DirectionalButton"

const Form = () => {
    return (
        <form className="flex flex-col gap-6 bg-white shadow p-8 rounded-3xl w-full lg:w-[76%]">
            <div className="flex flex-col gap-2">
                <label htmlFor="name">Full Name</label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    placeholder="Your full name"
                    className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="email">Email Address</label>
                <input
                    type="email"
                    id="email"
                    name="email"
                    placeholder="Your email address"
                    className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="phone">Phone Number</label>
                <input
                    type="tel"
                    id="phone"
                    name="phone"
                    placeholder="Your phone number"
                    className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                />
            </div>

            <div className="flex flex-col gap-2">
                <label htmlFor="interest">I'm interested in</label>
                <select id="interest" name="interest"
                    className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                >
                    <option value="">Select an option</option>
                    <option value="buying">Buying</option>
                    <option value="selling">Selling</option>
                    <option value="renting">Renting</option>
                </select>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="flex flex-col gap-4">
                    <label htmlFor="date">Preferred Date</label>
                    <input
                        type="date"
                        id="date"
                        name="date"
                        className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                    />
                </div>

                <div className="flex flex-col gap-4">
                    <label htmlFor="time">Preferred Time</label>
                    <input
                        type="time"
                        id="time"
                        name="time"
                        className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500"
                    />
                </div>
            </div>


            <div className="flex flex-col gap-4">
                <label htmlFor="message">Message</label>
                <textarea
                    id="message"
                    name="message"
                    placeholder="Tell us what you're looking for..."
                    className="border border-gray-200 outline-0 py-2 px-4 rounded-xl focus:border-cora-500 resize-none"
                />
            </div>

            <DirectionalButton
                type="submit"
                variant="accent"
                className="mt-2 w-full rounded-full bg-cora-700 px-6 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-cora-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cora-500"
            >
                Book Appointment
            </DirectionalButton>
        </form>
    )
}

export default Form