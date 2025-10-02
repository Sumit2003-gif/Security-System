import React from "react";
import ServiceOverview from "../Componet/Part2";
import servicesData from "../Componet/ServiceData";
import { useParams } from "react-router-dom";
import AboutHero1 from "../Componet/Aboy1";

const ServicePage = () => {
  const { id } = useParams(); // URL ka id
  const service = servicesData.find((s) => s.id.toString() === id);

  if (!service) {
    return <h2 className="text-center mt-10">Service Not Found</h2>;
  }

  return (
    <div className="overflow-hidden">
      {/* 👇 Ab data service object se aayega */}
      <AboutHero1 {...service.aboutData} />
      <ServiceOverview {...service.serviceData} />
    </div>
  );
};

export default ServicePage;
