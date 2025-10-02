import React from "react";
import SignupForm from "./SignupForm";

export default function Page() {
  return (
    <main className="min-h-screen bg-white flex items-stretch">
      <div className="mx-auto w-full max-w-[1200px] px-4 md:px-6 py-8 ">
        
        <div className="grid lg:grid-cols-2 gap-0 rounded-3xl overflow-hidden shadow-sm">
          
            <section className="bg-secondary px-6 sm:px-10 py-6">
                <div className="max-w-[520px]">
                
                    <div className="flex items-center gap-3 mb-6">
                        <button
                        aria-label="Back"
                        className="h-9 w-9 rounded-full flex items-center justify-center border border-black/10 bg-white"
                        >
                        ←
                        </button>
                        <div>
                        <p className="text-sm text-black/70">Kabete</p>
                        <p className="font-semibold">Marketplace</p>
                        </div>
                    </div>

                    <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-tertiary leading-tight">
                        Work with the
                        <br /> best. Right
                        <br /> now. Right
                        <br /> here.
                    </h1>

                    <p className="mt-6 text-sm sm:text-base text-black/70 leading-relaxed">
                        We&apos;re eager to hear about your project
                        needs and ready to create the perfect
                        digital solution.
                    </p>
                </div>
            </section>

            <section className="bg-white px-6 sm:px-10 py-6">
                <div className="max-w-[560px] lg:ml-auto">
                <h2 className="text-3xl font-bold text-tertiary mb-8">
                    Sign up
                </h2>
                <SignupForm />
                </div>
            </section>
        </div>
      </div>
    </main>
  );
}
