import React from "react";
import { CircleCheck } from "lucide-react";
const Section3 = () => {
  return (
    <div className="border-t border-[#4D4D4D] mt-10 py-7 h-full">
      <div className="flex gap-5 w-full">
        {/* {left} */}
        <div className="w-4/5 ">
          <div>
            <p className="text-3xl lg:text-5xl font-bold">
              Open source security
            </p>
            <p className="text-3xl lg:text-5xl">
              <span className="text-[#2596be] hover:underline hover:cursor-pointer">
                Ubuntu Pro
              </span>{" "}
              is more than Linux. <br></br>
              <span className="text-[#2596be] hover:underline hover:cursor-pointer">
                Security and compliance{" "}
              </span>
              for the full stack.{" "}
            </p>
          </div>
          <div className="py-10 lg:w-1/2 text-lg">
            <p>
              Secure your open source apps. Patch the full stack, from kernel to
              library and applications, for CVE compliance. Governments and
              auditors certify Ubuntu for FedRAMP, FISMA and HITECH.{" "}
            </p>
          </div>
        </div>
        {/* right */}
        <div className="w-1/4 hidden lg:block">
          <div className="w-full mt-3">
            <div className="w-full border-b pb-2 border-[#4D4D4D]">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_114/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F22c5fb07-nist-logo.png"
                className="w-12"
              />
            </div>
            <div className="w-full border-b border-[#4D4D4D]">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_192/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F2354ee4f-%40sec-logo.png"
                className="w-25"
              />
            </div>
            <div className="w-full border-b border-[#4D4D4D]">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_136/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fc7af6eb5-disa-logo.png"
                className="w-20"
              />
            </div>
            <div className="w-full border-b border-[#4D4D4D]">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_78/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F4710d3ba-cis-logo.png"
                className="w-10"
              />
            </div>
            <div className="w-full border-[#4D4D4D]">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_78/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Faa0ad2ff-csec-logo.png"
                className="w-10"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-7 border-b pb-8 border-[#4D4D4D]">
        <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
          <div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Up to 12 years of security maintenance requirements
              </p>{" "}
            </div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Cyber Resilience Act (CRA): Meet your CRA
              </p>{" "}
            </div>
          </div>
          <div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Kernel Livepatch for 24/7 patching with no downtime
              </p>{" "}
            </div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                DISA/STIG hardening for DoD compliance
              </p>{" "}
            </div>
          </div>
          <div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Expanded security for infrastructure and applications
              </p>{" "}
            </div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                CIS profiles for cyber defence and malware prevention
              </p>{" "}
            </div>
          </div>
          <div>
            <div>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                FIPS 140-2 cryptographic modules certified by NIST
              </p>{" "}
            </div>
          </div>
        </div>
      </div>
      <div className="flex justify-center mb-20">
        <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
          Secure all open source
        </button>
      </div>

      <div>
        <div className="mt-5 lg:flex gap-5 border-t py-6 border-[#4D4D4D]">
          {/* {left} */}
          <div className="mx-auto mt-7 lg:mt-0 md:hidden lg:block">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_jpg,q_auto,fl_sanitize,w_1681/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fc2e101d2-Significant%20enterprise%20savings.jpg"
              className="w-150 mx-auto"
            />
          </div>
          {/* {Right} */}
          <div className="lg:w-1/2">
            <p className="text-3xl mt-10 lg:mt-0 lg:text-5xl font-bold">
              Significant enterprise savings
            </p>
            <p className="text-3xl lg:text-5xl">
              Sustainable open source at the lowest cost, everywhere.
            </p>
            <p className="text-lg mt-10">
              Rethink what’s possible with Linux and open source. Companies
              engage Canonical to drive down open source operating costs.
              Automate everything: multi-cloud operations, bare metal
              provisioning, edge clusters and IoT.
            </p>
            <div className="mt-10">
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                No mandatory subscriptions for Ubuntu
              </p>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Security, support, and fully managed infra and apps
              </p>{" "}
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Public cloud, data center, edge cluster, and appliances
              </p>{" "}
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Long term maintenance commitment
              </p>{" "}
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Transparent pricing for enterprise and ISV
              </p>{" "}
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Switch from VMware to OpenStack
              </p>{" "}
            </div>
            <div className="border-t border-[#4D4D4D]">
              <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
                Let's talk open source
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-[#4D4D4D]">
        <div className="mt-10">
          <p className="lg:text-5xl font-bold text-3xl">
            Public cloud optimization
          </p>
          <p className="lg:text-4xl text-3xl">
            Most public cloud instances are Ubuntu, for performance and
            security.
          </p>
        </div>
        <div className="flex gap-10">
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_352/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F86ee4118-uber-logo.png"
            className="w-15"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_726/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fd1a04730-spotify-logo.png"
            className="w-25 "
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_872/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fce3090ee-bnp-paribas-logo.png"
            className="w-25"
          />
        </div>
        <div>
          <div className="sm:mt-7 border-b pb-8 border-[#4D4D4D]">
            <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
              <div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Optimized kernels for AWS, Azure, Google, Oracle, IBM
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    FIPS, CIS hardening and CVE fixes with Ubuntu Pro
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Minimize rolling reboots with Kernel Livepatch
                  </p>{" "}
                </div>
              </div>
              <div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Network & storage performance optimization
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    DISA/STIG hardening for DoD compliance
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Cyber Resilience Act (CRA): Meet your CRA
                  </p>{" "}
                </div>
              </div>
              <div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Expanded security for infrastructure and applications
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    CIS profiles for cyber defence and malware prevention
                  </p>{" "}
                </div>
              </div>
              <div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    FIPS 140-2 cryptographic modules certified by NIST
                  </p>{" "}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mb-15">
          <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
            Learn More
          </button>
          <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
        </div>
      </div>
    </div>
  );
};

export default Section3;
