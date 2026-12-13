import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { ServiceCard } from "@/data/servicesIndex";
import { Emblem } from "./services/PastoralArt";

export const ServiceCardItem = ({ service }: { service: ServiceCard }) => (
  <Link
    to={service.href}
    className="directory-entry"
    data-theme={service.category}
  >
    <div>
      <span>
        <Emblem name={service.id} />
      </span>
      <ArrowUpRight size={21} />
    </div>
    <small>{service.category}</small>
    <h2>{service.title}</h2>
    <p>{service.short}</p>
  </Link>
);
