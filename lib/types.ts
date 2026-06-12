export type Client = {
  id: string;
  name: string | null;
  phone: string | null;
  email: string | null;
  notes: string | null;
  is_registered: boolean;
  auth_user_id: string | null;
  created_at: string;
};

export type Device = {
  id: string;
  client_id: string;
  label: string | null;
  type: string | null;
  os: string | null;
  model: string | null;
  notes: string | null;
  updated_at: string;
};

export type RelatedClient = {
  relationshipId: string;
  label: string | null;
  client: Client;
  devices: Device[];
};

export type Message = {
  id: string;
  conversation_id: string;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export type Conversation = {
  id: string;
  requester_client_id: string | null;
  subject_client_id: string | null;
  device_id: string | null;
  device_context: string | null;
  status: string;
  problem_summary: string | null;
  ai_diagnosis: string | null;
  created_at: string;
  resolved_at: string | null;
};
