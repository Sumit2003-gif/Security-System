import React from "react";
import About from "../Componet/Aboy1";
import ServiceOverview from "../Componet/Part2";
import servicesData from "../Componet/ServiceData";
import { useParams } from "react-router-dom";

const ServicePage = () => {
  const { id } = useParams(); // URL ka id
  const service = servicesData.find((s) => s.id.toString() === id);

  if (!service) {
    return <h2 className="text-center mt-10">Service Not Found</h2>;
  }

  return (
    <div>
      {/* 👇 Ab data service object se aayega */}
      <About {...service.aboutData} />
      <ServiceOverview {...service.serviceData} />
    </div>
  );
};

export default ServicePage;
