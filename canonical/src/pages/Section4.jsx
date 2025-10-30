import React from "react";
import { CircleCheck } from "lucide-react";

const Section4 = () => {
  return (
    <div className="border-t border-[#4D4D4D]">
      <div className="mt-5 lg:flex gap-15 border-b border-[#4D4D4D]">
        {/* {left} */}
        <div className="lg:w-1/2">
          <p className="text-3xl lg:text-5xl font-bold">
            Multi-cloud Kubernetes and containers
          </p>
          <p className="text-3xl lg:text-5xl mt-4">
            <span className="text-[#2596be]">AKS. EKS. GKE.</span> Kubeadm.{" "}
            <span className="text-[#2596be]">
              MicroK8s. Charmed Kubernetes.
            </span>{" "}
            All on Ubuntu.
          </p>
          <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_372/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fb0292231-aws-logo.png"
              className="w-15 h-25 border-white"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_764/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F8e354832-is-dark%3Dtrue.png"
              className="w-30 h-26"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_670/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F9e14fd33-microsoft-azure-logo.png"
              className="w-30 h-30"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_324/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F6f7d29aa-liberty-global-logo.png"
              className="w-12 h-25"
            />
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_760/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F0f0a0c1d-aci-logo.png"
              className="w-25"
            />
          </div>
          <div className="">
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Support for all public cloud Kubernetes
            </p>
            <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              On-prem MicroK8s, Charmed K8s, kubeadm
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Fully managed Kubernetes on-prem or public cloud
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Full stack support for apps, Kubernetes and OS
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Stability through long term support
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              K8s architecture and deployment consulting
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Stability through long term support
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Model-driven Kubernetes Operators
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              Cloud-native workload migration services
            </p>{" "}
            <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
              <span>
                {" "}
                <CircleCheck size={20} />
              </span>
              GPU enablement for AI/ML workloads
            </p>{" "}
          </div>
        </div>
        {/* {Right} */}
        <div className="mx-auto mt-7 lg:mt-0 md:hidden lg:block">
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1681/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F1cbb17af-Multi-cloud%20Kubernetes%20%20and%20containers.png"
            className="lg:w-160 h-full mx-auto"
          />
        </div>
      </div>
      <div className="flex justify-center mt-5 pb-9">
        <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
          Learn More
        </button>
        <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
      </div>

      <div className="border-t mt-10 border-[#4D4D4D]">
        <div className="mt-10">
          <p className="lg:text-5xl font-bold text-3xl">
            Carrier–grade private cloud
          </p>
          <p className="lg:text-4xl text-3xl mt-4">
            Operate{" "}
            <span className="text-[#2596be]">private cloud the smart way</span>{" "}
            – supported or{" "}
            <span className="text-[#2596be]">fully managed.</span>
          </p>
        </div>
        <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_258/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Faabc2a34-bestbuy-logo.png"
            className="w-13 h-35"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_250/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F83e8dd19-bt-logo.png"
            className="w-15 h-30"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_578/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F8b939be3-deutsche-telekom.png"
            className="w-32"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_578/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fb6d5d92b-rabobank-logo.png"
            className="w-25"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_576/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F2c5c1540-Bloomberg-Logo.png"
            className="w-25"
          />
          <img
            src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_536/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F99a69f52-ATT-Logo.png"
            className="w-25 h-30"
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
                    12 year security maintenance and support
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Hyperconverged or segregated architecture
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Carrier-grade NFVI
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
                    Hyperconverged or segregated architecture
                  </p>{" "}
                </div>
                <div>
                  <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                    <span>
                      {" "}
                      <CircleCheck size={20} />
                    </span>
                    Integrated logging, monitoring, and alerting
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
                    Platform and infrastructure hardening, and alerting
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
        <div className="flex justify-center ">
          <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
            Learn More
          </button>
          <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
        </div>

        <div className="mt-20 lg:flex gap-15 py-5 border-t border-[#4D4D4D]">
          {/* {Right} */}
          <div className="mx-auto mt-7 lg:mt-0 md:hidden lg:block">
            <img
              src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_1681/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F21ef9142-Ultra%20Secure%20Things.png"
              className="w-180 h-full mx-auto"
            />
          </div>
          {/* {left} */}
          <div className="lg:w-1/2">
            <p className="text-3xl lg:text-5xl font-bold">
              Ultra secure things
            </p>
            <p className="text-3xl lg:text-5xl mt-4">
              <span className="text-[#2596be]">Ubuntu Core </span>with
              transactional updates for a better embedded Linux.
            </p>
            <div className="flex space-x-4 sm:space-x-0 sm:gap-10 flex-wrap">
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_400/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F86b50f30-intel-new-logo.png"
                className="w-15 h-28 border-white"
              />
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_526/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F1af15900-rexroth-logo.png"
                className="w-20 h-26"
              />
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_376/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F0d5fc741-arm-logo.png"
                className="w-20 h-30"
              />
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_344/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2F703330cd-dell-technologies-logo-white.png"
                className="w-17 h-27"
              />
              <img
                src="https://res.cloudinary.com/canonical/image/fetch/f_auto,q_auto,fl_sanitize,w_758/https%3A%2F%2Fassets.ubuntu.com%2Fv1%2Fd689e3b6-advantech-logo.png"
                className="w-25 h-30"
              />
            </div>
            <div className="">
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                OTA compressed updates for apps, kernel, and OS
              </p>
              <p className="flex gap-5 border-t py-5 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Automatic rollback and data snapshots
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Managed private app stores for secure fleet management
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                DevSecOps pipeline for edge app delivery
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Stability through long term support
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                K8s architecture and deployment consulting
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Stability through long term support
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Model-driven Kubernetes Operators
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                Cloud-native workload migration services
              </p>{" "}
              <p className="flex gap-5 border-t py-4 border-[#4D4D4D]">
                <span>
                  {" "}
                  <CircleCheck size={20} />
                </span>
                GPU enablement for AI/ML workloads
              </p>{" "}
            </div>
          </div>
        </div>
        <div className="flex justify-center pb-9 border-t border-[#4D4D4D] mt-5">
          <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
            Learn More
          </button>
          <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
        </div>
      </div>
    </div>
  );
};

export default Section4;
