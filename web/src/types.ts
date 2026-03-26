export interface Resource {
  id: number;
  name: string;
  category: string;
  description: string;
  website: string;
  latitude: number;
  longitude: number;
  createdAt: string;
  phone?: string;
  email?: string;
  address?: string;
  hours?: string;
  details?: ResourceDetail;
  events?: Event[];
}

export interface ResourceDetail {
  id: number;
  resourceId: number;
  fullBiography: string;
}

export interface Event {
  id: number;
  resourceId: number;
  title: string;
  description: string;
  eventDate: string;
  resourceName?: string;
}
