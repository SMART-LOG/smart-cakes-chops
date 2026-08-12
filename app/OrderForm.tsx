"use client";

import { FormEvent, useState } from "react";

type OrderFormProps = {
  productName?: string;
};

export default function OrderForm({
  productName = "",
}: OrderFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(productName);
  const [quantity, setQuantity] = useState("1");
  const [date, setDate] = useState("");
  const [deliveryType, setDeliveryType] = useState("Delivery");
  const [address, setAddress] = useState("");
  const [instructions, setInstructions] = useState("");

  // Cake details
  const [cakeFlavour, setCakeFlavour] = useState("");
  const [cakeSize, setCakeSize] = useState("");
  const [cakeMessage, setCakeMessage] = useState("");
  const [cakeDesign, setCakeDesign] = useState("");

  const [submitted, setSubmitted] = useState(false);

  const isCake = product.toLowerCase().includes("cake");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const cakeDetails = isCake
      ? `
*Cake Details*
Flavour: ${cakeFlavour || "Not specified"}
Size: ${cakeSize || "Not specified"}
Message on Cake: ${cakeMessage || "None"}
Preferred Colour / Design: ${cakeDesign || "Not specified"}
`
      : "";

    const message = `
Hello SMART Cakes & Chops 👋

I would like to place an order.

*Customer Details*
Name: ${name}
Phone: ${phone}

*Order Details*
Product: ${product}
Quantity: ${quantity}
Preferred Date: ${date}

${cakeDetails}

*Fulfilment*
Option: ${deliveryType}
Address: ${
      deliveryType === "Delivery" ? address : "Pickup"
    }

*Special Instructions*
${instructions || "None"}

Thank you.
    `.trim();

    const whatsappUrl = `https://wa.me/2349048634020?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
  }

  return (
    <section
      id="order"
      className="bg-[#fffaf8] px-5 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl">

        {/* HEADER */}
        <div className="mb-10 text-center">
          <span className="font-bold text-[#e62963]">
            PLACE YOUR ORDER
          </span>

          <h2 className="mt-3 text-4xl font-black md:text-5xl">
            Let's Make Something Delicious
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Fill in your order details and we'll receive everything
            directly on WhatsApp.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl bg-white p-5 shadow-xl sm:p-8"
        >

          {/* CUSTOMER NAME */}
          <div>
            <label className="text-sm font-bold">
              Full Name
            </label>

            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#e62963]"
            />
          </div>

          {/* PHONE */}
          <div className="mt-5">
            <label className="text-sm font-bold">
              Phone Number
            </label>

            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="08012345678"
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-[#e62963]"
            />
          </div>

          {/* PRODUCT */}
          <div className="mt-5">
            <label className="text-sm font-bold">
              Product
            </label>

            <select
              required
              value={product}
              onChange={(e) => {
                setProduct(e.target.value);

                // Clear cake details when customer changes
                // from a cake to another product.
                if (!e.target.value.toLowerCase().includes("cake")) {
                  setCakeFlavour("");
                  setCakeSize("");
                  setCakeMessage("");
                  setCakeDesign("");
                }
              }}
              className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#e62963]"
            >
              <option value="">
                Select a product
              </option>

              <option value="Birthday Cake">
                Birthday Cake
              </option>

              <option value="Wedding Cake">
                Wedding Cake
              </option>

              <option value="Anniversary Cake">
                Anniversary Cake
              </option>

              <option value="Engagement Cake">
                Engagement Cake
              </option>

              <option value="Graduation Cake">
                Graduation Cake
              </option>

              <option value="Children's / Themed Cake">
                Children's / Themed Cake
              </option>

              <option value="Number Cake">
                Number Cake
              </option>

              <option value="Photo Cake">
                Photo Cake
              </option>

              <option value="Red Velvet Cake">
                Red Velvet Cake
              </option>

              <option value="Chocolate Cake">
                Chocolate Cake
              </option>

              <option value="Vanilla Cake">
                Vanilla Cake
              </option>

              <option value="Fruit Cake">
                Fruit Cake
              </option>

              <option value="Cupcakes">
                Cupcakes
              </option>

              <option value="Bento / Mini Cake">
                Bento / Mini Cake
              </option>

              <option value="Parfait">
                Parfait
              </option>

              <option value="Small Chops">
                Small Chops
              </option>

              <option value="Cookies">
                Cookies
              </option>

              <option value="Brownies">
                Brownies
              </option>

              <option value="Doughnuts">
                Doughnuts
              </option>

              <option value="Meat Pie">
                Meat Pie
              </option>

              <option value="Sausage Rolls">
                Sausage Rolls
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* QUANTITY */}
          <div className="mt-5">
            <label className="text-sm font-bold">
              Quantity
            </label>

            <input
              type="number"
              min="1"
              required
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
            />
          </div>

          {/* CAKE DETAILS */}
          {isCake && (
            <div className="mt-5 rounded-2xl bg-pink-50 p-5">

              <h3 className="font-black text-[#e62963]">
                Cake Details
              </h3>

              {/* FLAVOUR */}
              <div className="mt-4">
                <label className="text-sm font-bold">
                  Cake Flavour
                </label>

                <select
                  required
                  value={cakeFlavour}
                  onChange={(e) =>
                    setCakeFlavour(e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#e62963]"
                >
                  <option value="">
                    Select flavour
                  </option>

                  <option value="Vanilla">
                    Vanilla
                  </option>

                  <option value="Chocolate">
                    Chocolate
                  </option>

                  <option value="Red Velvet">
                    Red Velvet
                  </option>

                  <option value="Fruit">
                    Fruit
                  </option>

                  <option value="Marble">
                    Marble
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* SIZE */}
              <div className="mt-4">
                <label className="text-sm font-bold">
                  Cake Size
                </label>

                <select
                  required
                  value={cakeSize}
                  onChange={(e) =>
                    setCakeSize(e.target.value)
                  }
                  className="mt-2 w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-[#e62963]"
                >
                  <option value="">
                    Select cake size
                  </option>

                  <option value="6 inch">
                    6 inch
                  </option>

                  <option value="8 inch">
                    8 inch
                  </option>

                  <option value="10 inch">
                    10 inch
                  </option>

                  <option value="12 inch">
                    12 inch
                  </option>

                  <option value="Custom size">
                    Custom size
                  </option>
                </select>
              </div>

              {/* MESSAGE */}
              <div className="mt-4">
                <label className="text-sm font-bold">
                  Message on Cake
                </label>

                <input
                  type="text"
                  value={cakeMessage}
                  onChange={(e) =>
                    setCakeMessage(e.target.value)
                  }
                  placeholder="e.g. Happy Birthday Sarah"
                  className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
                />
              </div>

              {/* DESIGN */}
              <div className="mt-4">
                <label className="text-sm font-bold">
                  Preferred Colour / Design
                </label>

                <textarea
                  rows={3}
                  value={cakeDesign}
                  onChange={(e) =>
                    setCakeDesign(e.target.value)
                  }
                  placeholder="Describe your preferred colour, design or decoration."
                  className="mt-2 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
                />
              </div>
            </div>
          )}

          {/* DATE */}
          <div className="mt-5">
            <label className="text-sm font-bold">
              Preferred Date
            </label>

            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
            />
          </div>

          {/* DELIVERY / PICKUP */}
          <div className="mt-5">
            <label className="text-sm font-bold">
              Fulfilment Option
            </label>

            <div className="mt-3 grid grid-cols-2 gap-3">

              <button
                type="button"
                onClick={() =>
                  setDeliveryType("Delivery")
                }
                className={`rounded-xl border px-4 py-3 font-bold ${
                  deliveryType === "Delivery"
                    ? "border-[#e62963] bg-pink-50 text-[#e62963]"
                    : "border-gray-200"
                }`}
              >
                Delivery
              </button>

              <button
                type="button"
                onClick={() =>
                  setDeliveryType("Pickup")
                }
                className={`rounded-xl border px-4 py-3 font-bold ${
                  deliveryType === "Pickup"
                    ? "border-[#e62963] bg-pink-50 text-[#e62963]"
                    : "border-gray-200"
                }`}
              >
                Pickup
              </button>

            </div>
          </div>

          {/* ADDRESS */}
          {deliveryType === "Delivery" && (
            <div className="mt-5">

              <label className="text-sm font-bold">
                Delivery Address
              </label>

              <textarea
                required
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
                placeholder="Enter your delivery address"
                rows={3}
                className="mt-2 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
              />

            </div>
          )}

          {/* SPECIAL INSTRUCTIONS */}
          <div className="mt-5">

            <label className="text-sm font-bold">
              Special Instructions
            </label>

            <textarea
              value={instructions}
              onChange={(e) =>
                setInstructions(e.target.value)
              }
              placeholder="Anything else we should know about your order?"
              rows={4}
              className="mt-2 w-full resize-none rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-[#e62963]"
            />

          </div>

          {/* SUBMIT */}
          <button
            type="submit"
            className="mt-7 w-full rounded-full bg-[#e62963] px-7 py-4 font-black text-white shadow-lg transition hover:-translate-y-1 hover:bg-[#c91e53]"
          >
            Send Order on WhatsApp →
          </button>

          {submitted && (
            <p className="mt-4 text-center text-sm font-semibold text-green-600">
              Your order details have been prepared for WhatsApp.
            </p>
          )}

        </form>
      </div>
    </section>
  );
}