import React from 'react';
import { Lock, ShieldCheck, Database, EyeOff, CheckCircle2 } from 'lucide-react';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <div className="border-b border-slate-800 pb-8 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider">
          <Lock className="w-3.5 h-3.5" />
          Surveillance Data Security
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
          CCTV Data Privacy & Surveillance Security Policy
        </h1>
        <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
          How Hi Vision Registered Brand safeguards your closed-circuit video feeds, encryption keys, and organizational camera metadata.
        </p>
      </div>

      <div className="space-y-8 text-xs sm:text-sm text-slate-300 leading-relaxed">
        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <Database className="w-5 h-5 text-cyan-400" />
            1. Total Local Data Sovereignty
          </h2>
          <p>
            Unlike consumer cloud doorbell cameras that transmit recorded clips to remote third-party public clouds, <strong>Hi Vision CCTV camera systems are built on an on-premises local storage architecture</strong>.
          </p>
          <p>
            All video footage, audio recordings, license plate logs, and facial recognition databases are recorded directly onto your on-site Enterprise NVR hard disks or private company NAS arrays. Hi Vision and TechieFormation maintain zero access or remote storage rights to your recorded media.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <EyeOff className="w-5 h-5 text-cyan-400" />
            2. End-to-End Encrypted Remote Access
          </h2>
          <p>
            When utilizing the Hi Vision mobile application or desktop CMS for remote streaming, peer-to-peer (P2P) tunnels are negotiated using bank-grade <strong>TLS 1.3 encryption and AES-256 stream payloads</strong>.
          </p>
          <ul className="space-y-2 pt-2 text-slate-300">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Zero cleartext video transmission across public internet gateways.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Multi-factor authentication (MFA) supported for admin console logins.</span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>Role-Based Access Control (RBAC) to restrict guard viewing permissions per camera zone.</span>
            </li>
          </ul>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-cyan-400" />
            3. NDAA Compliance & Zero Backdoor Guarantee
          </h2>
          <p>
            Hi Vision hardware is strictly compliant with NDAA guidelines and audited against unauthorized hidden backdoors. Camera firmware contains no hardcoded administrative passwords or unauthorized diagnostic phone-home routines.
          </p>
        </div>
      </div>
    </div>
  );
};
