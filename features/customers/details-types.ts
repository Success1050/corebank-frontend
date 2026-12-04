export type CustomerProfile = {
  id: string;
  customerNumber: string;
  firstName: string;
  middleName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  nationality: string;
  maritalStatus: string;
  occupation: string;
  bvn: string;
  nin: string;
  status: "active" | "inactive";
  phone: string;
  altPhone: string | null;
  email: string;
  state: string;
  lga: string;
  country: string;
  address: string;
};

export type CustomerDocument = {
  id: string;
  name: string;
  fileType: "JPEG" | "PNG" | "PDF";
  sizeMb: number;
  type: string;
  verifiedAt: string;
  channel: string;
};

export type RelatedParty = {
  id: string;
  name: string;
  group: "individual" | "business";
  partyType: string;
  relationship: string;
  ownership: string | null;
  idNumber: string;
  status: "active" | "inactive";
};

export type CustomerCase = {
  id: string;
  alertType: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  raisedAt: string;
  officer: string;
  status: "under-review" | "resolved" | "open";
};

export type CustomerNote = {
  id: string;
  title: string;
  category: string;
  body: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
};

export type AuditEvent = {
  id: string;
  at: string;
  user: string;
  activity: string;
  module: string;
  record: string;
  ip: string;
  status: "successful" | "failed";
};
