import React from 'react';
import { SERVICES_DATA } from '../data/servicesData';
import { 
  Wrench, 
  ShieldCheck, 
  Cpu, 
  Smartphone, 
  HardDrive, 
  Clock, 
  CheckCircle2, 
  FileText, 
  ArrowRight,
  ExternalLink
} from 'lucide-react';

interface ServicesPageProps {
  onOpenQuickQuote: () => void;
  onOpenTechieFormation: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  onOpenQuickQuote,
  onOpenTechieFormation
}) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Wrench': return <Wrench className="w-6 h-6 text-[#E60012]" />;
      case 'ShieldCheck': return <ShieldCheck className="w-6 h-6 text-[#E60012]" />;
      case 'Cpu': return <Cpu className="w-6 h-6 text-[#E60012]" />;
      case 'Smartphone': return <Smartphone className="w-6 h-6 text-[#E60012]" />;
      case 'HardDrive': return <HardDrive className="w-6 h-6 text-[#E60012]" />;
      case 'Clock': return <Clock className="w-6 h-6 text-[#E60012]" />;
      default: return <Wrench className="w-6 h-6 text-[#E60012]" />;
    }
  };

  return (
    <div className="bg-[#F8F9FA] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md bg-red-50 border border-red-200 text-[#E60012] text-xs font-bold uppercase tracking-wider mb-2">
              <Wrench className="w-3.5 h-3.5" />
              Hi Vision® Professional Services
            </div>
            <h1 className="text-2xl sm:text-4xl font-black text-gray-900 tracking-tight">
              Turnkey CCTV Engineering &amp; Installation Services
            </h1>
            <p className="text-sm text-gray-600 mt-1 max-w-2xl">
              From initial CAD blueprint 3D site surveys to certified fiber optic structured cabling, NVR failover clustering, and preventive maintenance contracts.
            </p>
          </div>

          <button
            onClick={onOpenQuickQuote}
            className="px-6 py-3 rounded-lg bg-[#E60012] hover:bg-[#CC0010] text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all flex items-center gap-2 self-start md:self-auto cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Request Service Proposal</span>
          </button>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_DATA.map((service) => (
            <div
              key={service.id}
              className="bg-white border border-gray-200 hover:border-[#E60012] rounded-2xl p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center">
                  {getIcon(service.iconName)}
                </div>

                <div>
                  <span className="text-[10px] font-bold text-[#E60012] uppercase tracking-wider block mb-1">
                    {service.badge}
                  </span>
                  <h3 className="text-lg font-bold text-gray-900">
                    {service.title}
                  </h3>
                </div>

                <p className="text-xs text-gray-600 leading-relaxed">
                  {service.shortDesc}
                </p>

                <div className="pt-2 border-t border-gray-100 space-y-2">
                  <span className="text-[11px] font-bold text-gray-900 uppercase tracking-wider block">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1.5">
                    {service.deliverables.slice(0, 4).map((deliv: string, idx: number) => (
                      <li key={idx} className="text-xs text-gray-600 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{deliv}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between text-xs">
                <span className="text-gray-500 font-medium line-clamp-1">{service.suitableFor}</span>
                <button
                  onClick={onOpenQuickQuote}
                  className="text-[#E60012] font-bold hover:underline flex items-center gap-1 cursor-pointer shrink-0 ml-2"
                >
                  <span>Book</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Synergy with TechieFormation Banner */}
        <div className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#E60012]">
                Certified Network Architecture
              </span>
              <h3 className="text-xl font-black text-gray-900">
                Software Integration Powered by TechieFormation
              </h3>
              <p className="text-xs text-gray-600 max-w-2xl leading-relaxed">
                Large-scale multi-branch surveillance deployments require robust cloud routing, VLAN network segmentation, and secure mobile streaming. TechieFormation provides the network software layer ensuring zero bandwidth bottlenecks and complete data privacy.
              </p>
            </div>

            <button
              onClick={onOpenTechieFormation}
              className="px-5 py-3 rounded-lg bg-gray-900 hover:bg-gray-800 text-white font-bold text-xs flex items-center gap-2 shrink-0 cursor-pointer shadow-sm"
            >
              <span>View TechieFormation Architecture</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#E60012]" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
