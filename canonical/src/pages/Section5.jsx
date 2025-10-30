import React from "react";
import { CircleCheck } from "lucide-react";

const Section5 = () => {
  return (
    <div>
      {/* {work station} */}
      <div className="mt-10">
        <img
          src="https://res.cloudinary.com/canonical/image/fetch/f_jpg,q_auto,fl_sanitize,w_1920/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Ff1f39b12-workstations-desktops.jpg"
          className=""
        />
        <div className="border-t  border-[#4D4D4D]">
          <div className="mt-10">
            <p className="lg:text-5xl font-bold text-3xl">
              Workstations and desktops
            </p>
            <p className="lg:text-4xl text-3xl mt-4">
              <span className="text-[#2596be]">Optimized AI/ML </span> and cloud
              devops.<br></br> The professional developer’s preference.
            </p>
          </div>
          <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_760/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F3e3e698b-nvidia-logo.png"
              className="w-20  h-35"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_400/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F86b50f30-intel-new-logo.png"
              className="w-15  h-35"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_556/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fcc247653-amd-logo.png"
              className="w-32  h-35"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_328/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Faf7e6fff-hp-logo.png"
              className="w-15  h-33"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_344/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F703330cd-dell-technologies-logo-white.png"
              className="w-25  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_554/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fdc74391e-lenovo-logo.png"
              className="w-25  h-30"
            />
          </div>
          <div>
            <div className="sm:mt-7 pb-8 border-[#4D4D4D]">
              <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
                <div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Active Directory and LDAP integration lockdown
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Configuration lockdown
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
                      Local Kubernetes for offline development
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Full disk encryption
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
                      Security updates for the full open source stack
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Wide choice of SDN and storage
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
                      Encryption at rest for GDPR, HIPAA, FedRAMP
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      High availability
                    </p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center border-t border-[#4D4D4D]">
            <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
              Learn More
            </button>
            <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
          </div>
        </div>
      </div>
      {/* data ceneter */}
      <div className="mt-20">
        <img
          src="https://res.cloudinary.com/canonical/image/fetch/f_jpg,q_auto,fl_sanitize,w_1920/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fb87d6e1f-Data%20centre%20automation.jpg"
          className=""
        />
        <div className="border-t  border-[#4D4D4D]">
          <div className="mt-10">
            <p className="lg:text-5xl font-bold text-3xl">
              Data center automation
            </p>
            <p className="lg:text-4xl text-3xl mt-4">
              Turn a rack into a bare metal cloud. <br></br>{" "}
              <span className="text-[#2596be]">
                Metal-as-a-Service provisions
              </span>
              Windows, ESXi, and Linux.
            </p>
          </div>
          <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_768/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fd34aeb87-verizon-logo.png"
              className="w-25 h-35"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_620/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F874b530e-telefonica-logo.png"
              className="w-35  h-35"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_376/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Ffe4dad9a-tele2-logo.png"
              className="w-25  h-34"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_454/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F06faa04e-telecom-italia-logo.png"
              className="w-25  h-33"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_480/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F54f03cb5-nec-logo.png"
              className="w-20  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_902/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F5bcba2d8-barclays-logo.png"
              className="w-25  h-30"
            />
          </div>
          <div>
            <div className="sm:mt-7 pb-8 border-[#4D4D4D]">
              <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
                <div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Bare metal cloud with on-demand servers
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Super fast install from scratch
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      API-driven DHCP, DNS, PXE, IPAM, provisioning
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
                      Remote edge cluster operations, RHEL, Ubuntu
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS, RHEL, Ubuntu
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
                      Security updates for the full open source stack
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      LDAP authentication and RBAC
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
                      Encryption at rest for GDPR, HIPAA, FedRAMP
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      High availability
                    </p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center border-t border-[#4D4D4D]">
            <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
              Learn More
            </button>
            <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
          </div>
        </div>
      </div>
      {/* {smart robot} */}
      <div className="mt-20">
        <img
          src="https://res.cloudinary.com/canonical/image/fetch/f_jpg,q_auto,fl_sanitize,w_1920/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F242da2dc-Smart%20robots%20of%20all%20shapes%20and%20sizes.jpg"
          className=""
        />
        <div className="border-t  border-[#4D4D4D]">
          <div className="mt-10">
            <p className="lg:text-5xl font-bold text-3xl">
              Smart robots of all shapes and sizes
            </p>
            <p className="lg:text-4xl text-3xl mt-4">
              From turtles to trucks,{" "}
              <span className="text-[#2596be]">
                Ubuntu drives the robot revolution.{" "}
              </span>
            </p>
          </div>
          <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_356/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F938bc6df-ABB-logo.png"
              className="w-15 h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_450/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F24808373-pal-robotics-logo.png"
              className="w-20  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_714/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F8825054e-Kuka-logo.png"
              className="w-20  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_622/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F213d7454-apollo-logo.png"
              className="w-25  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_826/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Ffeb30dca-bosch-logo.png"
              className="w-25  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_322/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Ffbbc29ef-bmw-logo.png"
              className="w-15 h-30"
            />
          </div>
          <div>
            <div className="sm:mt-7 pb-8 border-[#4D4D4D]">
              <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
                <div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Bare metal cloud with on-demand servers
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Super fast install from scratch
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      API-driven DHCP, DNS, PXE, IPAM, provisioning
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
                      Remote edge cluster operations, RHEL, Ubuntu
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS, RHEL, Ubuntu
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
                      Security updates for the full open source stack
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      LDAP authentication and RBAC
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
                      Encryption at rest for GDPR, HIPAA, FedRAMP
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      High availability
                    </p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center border-t border-[#4D4D4D]">
            <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
              Learn More
            </button>
            <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
          </div>
        </div>
      </div>
      {/* {multi cloud} */}
      <div className="mt-20">
        <img
          src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1920/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F6d657910-Multi-cloud%20Applications%C2%A0%C2%A0Beyond%20PAAS.png"
          className=""
        />
        <div className="border-t  border-[#4D4D4D]">
          <div className="mt-10">
            <p className="lg:text-5xl font-bold text-3xl">
              Multi–cloud applications – beyond PAAS
            </p>
            <p className="lg:text-4xl text-3xl mt-4">
              <span className="text-[#2596be]">
                Universal model-driven operators for classic
              </span>{" "}
              and <span className="text-[#2596be]">Kubernetes estate.</span>
            </p>
          </div>
          <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_790/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F70b63088-Panasonic_logo.png"
              className="w-25 h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1036/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F9eff2c35-scania-logo.png"
              className="w-30  h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_722/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F84772462-sbi-bits-logo.png"
              className="w-25 h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1036/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fe31ed5d5-swissquote-logo.png"
              className="w-35 h-30"
            />
          </div>
          <div>
            <div className="sm:mt-7 pb-8 border-[#4D4D4D]">
              <div className="grid lg:grid-cols-4 md:gap-10 md:grid-cols-2 grid-cols-1">
                <div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Bare metal cloud with on-demand servers
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      Super fast install from scratch
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      API-driven DHCP, DNS, PXE, IPAM, provisioning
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
                      Remote edge cluster operations, RHEL, Ubuntu
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      VMWare ESXi, Windows, CentOS, RHEL, Ubuntu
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
                      Security updates for the full open source stack
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      LDAP authentication and RBAC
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
                      Encryption at rest for GDPR, HIPAA, FedRAMP
                    </p>{" "}
                  </div>
                  <div>
                    <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                      <span>
                        {" "}
                        <CircleCheck size={20} />
                      </span>
                      High availability
                    </p>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex justify-center border-t border-[#4D4D4D]">
            <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
              Learn More about universal operators
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Section5;
