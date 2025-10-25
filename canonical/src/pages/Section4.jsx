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
          <div className="flex gap-10">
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
            className="lg:w-140 h-full mx-auto"
          />
        </div>
      </div>
      <div className="flex justify-center mt-5 pb-9">
        <button className="border border-gray-300 px-4 py-1 mt-5 hover:cursor-pointer hover:bg-white/10">
          Learn More
        </button>
        <p className="text-[#2596be] px-4 py-1 mt-5 ">Contact us ›</p>
      </div>
    </div>
  );
};

export default Section4;
