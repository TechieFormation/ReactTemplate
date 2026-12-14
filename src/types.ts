export type CameraCategory = 'all' | 'bullet' | 'dome' | 'ptz' | 'fisheye' | 'thermal' | 'nvr';

export interface CameraSpecs {
  sensor: string;
  resolution: string;
  focalLength: string;
  fov: string;
  minIllumination: string;
  irDistance: string;
  wdr: string;
  compression: string;
  frameRate: string;
  audio: string;
  storage: string;
  network: string;
  power: string;
  ingress: string;
  operatingTemp: string;
  dimensions: string;
  weight: string;
  certifications: string;
}

export interface CCTVProduct {
  id: string;
  modelCode: string;
  name: string;
  category: CameraCategory;
  categoryLabel: string;
  series: string;
  tagline: string;
  resolutionBadge: string;
  image: string;
  additionalImages: string[];
  keyHighlights: string[];
  specs: CameraSpecs;
  idealFor: string[];
  priceRange: string;
  inStock: boolean;
  isFeatured: boolean;
  warrantyYears: number;
}

export interface QuoteRequestFormData {
  fullName: string;
  email: string;
  phone: string;
  companyName: string;
  city: string;
  propertyType: 'commercial' | 'warehouse' | 'residential' | 'retail' | 'industrial' | 'educational';
  cameraTypePreference: string;
  estimatedCameraCount: string;
  storageRetention: string;
  installationRequired: 'yes-turnkey' | 'supply-only' | 'site-survey-first';
  cableInfrastructureNeeded: boolean;
  selectedProductId?: string;
  selectedProductModel?: string;
  projectNotes: string;
}

export interface SubmittedQuote {
  quoteId: string;
  timestamp: string;
  formData: QuoteRequestFormData;
  estimatedRange: {
    min: number;
    max: number;
    currency: string;
  };
}

export interface ServiceItem {
  id: string;
  title: string;
  badge: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  specsIncluded: string[];
  suitableFor: string;
  iconName: string;
}

export interface TestimonialItem {
  id: string;
  clientName: string;
  designation: string;
  organization: string;
  industry: string;
  rating: number;
  review: string;
  systemInstalled: string;
  location: string;
  date: string;
  verified: boolean;
}
