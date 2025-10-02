"use client";
import React, { useState } from "react";
import 'react-phone-number-input/style.css'
import PhoneInput from 'react-phone-number-input'
import { toast } from 'react-toastify'
export default function SignupForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    country: "Kenya",
    phone: "",
    message: "",
    agree: false,
  });

  const [country, setCountry] = useState('KE')

  const CustomArrow = () => (
    <svg
      className="w-5 h-6 text-tertiary pl-[2px] ml-[4px]" // Tailwind classes for styling
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  );

  const handle = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const submit = (e) => {
    e.preventDefault();
    // simple demo: log values
    console.log("Form submitted:", form);
    toast.success('Form submitted successfully', {
      autoClose: 5000,
      
      });
    
  };

  const field =
    "w-full rounded-xl border border-black/10 shadow-sm bg-white h-12 px-4 outline-none focus:ring-1 focus:ring-primary focus:border-primary";

  return (
    <form onSubmit={submit} className="space-y-5">
        {/* names */}
        <div className="grid xs:grid-cols-2 gap-4">
            <div>
            <label className="block text-sm mb-2">First name</label>
            <input
                className={field}
                name="firstName"
                placeholder="John"
                value={form.firstName}
                onChange={handle}
                required
            />
            </div>
            <div>
            <label className="block text-sm mb-2">Last name</label>
            <input
                className={field}
                name="lastName"
                placeholder="Carter"
                value={form.lastName}
                onChange={handle}
                required
            />
            </div>
        </div>

        {/* email */}
        <div>
            <label className="block text-sm mb-2">Email</label>
            <input
            type="email"
            className={field}
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handle}
            required
            />
        </div>

        {/* country */}
        <div>
            <label className="block text-sm mb-2">Country of residence</label>
            <select
            className={field}
            name="country"
            value={form.country}
            onChange={handle}
            >
            <option>United States</option>
            <option>Kenya</option>
            <option>United Kingdom</option>
            <option>Canada</option>
            <option>Germany</option>
            </select>
        </div>

        {/* phone */}
        <div className='flex flex-col pl-4 sm:pl-0'>

            <span className='text-white font-medium text-[16px] mb-2'>Phone</span>

            <div className="relative flex justify-center items-center h-full">
                <PhoneInput
                international
                countryCallingCodeEditable={false}
                defaultCountry="KE"
                value={form.phone}
                smartCaret={false}
                limitMaxLength
                className={field}
                onChange={e => {setForm({...form, phone:e});console.log(form)}}
                numberInputProps={{
                    className: ' text-tertiary py-4 outline-none ' // my Tailwind classes
                }}
                countrySelectProps={{
                    className:'bg-tertiary text-white ' ,// my Tailwind classes
                    arrowComponent: CustomArrow, 
                    
                }}
                onCountryChange={e => {setCountry(e);console.log(e);console.log(country)}}
                />
            </div>
                
                    
        </div>

        {/* message */}
        <div>
            <label className="block text-sm mb-2">Message*</label>
            <textarea
            className="w-full min-h-28 rounded-xl border border-black/10 bg-white p-4 outline-none focus:ring-1 focus:ring-primary focus:border-primary"
            name="message"
            placeholder="Describe what you need help with..."
            value={form.message}
            onChange={handle}
            required
            />
        </div>

        {/* agree */}
        <label className="flex items-center gap-2 text-sm select-none">
            <input
            type="checkbox"
            name="agree"
            checked={form.agree}
            onChange={handle}
            className="h-4 w-4 rounded border border-black/20"
            required
            />
            <p>
                I agree to the{" "}
            <a className="underline decoration-[var(--color-complimentary)] underline-offset-4" href="#">
            privacy policy
            </a>{" "}
            and{" "}
            <a className="underline decoration-[var(--color-complimentary)] underline-offset-4" href="#">
            terms of service
            </a>
            </p>
        </label>

        {/* button */}
        <button
            type="submit"
            className="w-full h-12 rounded-xl font-semibold bg-primary cursor-pointer text-white hover:opacity-90 transition shadow-md flex items-center justify-center gap-2"
        >
            Get a Referral Link <span aria-hidden>→</span>
        </button>
    </form>
  );
}
