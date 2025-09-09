import React from "react";
import { useParams } from "react-router-dom";
import servicesData from "./servicesData";
import ServicePage from "../Pages/ServicePage";

const ServiceId = () => {
  const { id } = useParams(); // e.g. /service/cctv-installation
  const service = servicesData.find((s) => s.id === id);

  if (!service) return <h2 className="text-center mt-10">Service Not Found</h2>;

  return <ServicePage aboutData={service.aboutData} serviceData={service.serviceData} />;
};

export default ServiceId;
