export const ROLES = ["customer", "vendor", "rider"] as const;
export type Role = (typeof ROLES)[number];

export const VEHICLES = ["bicycle", "motorcycle", "car"] as const;
export type Vehicle = (typeof VEHICLES)[number];

/** Labels for step 1 of the form: "I want to..." */
export const ROLE_ACTION: Record<Role, string> = {
  customer: "Order food",
  vendor: "Sell food",
  rider: "Deliver",
};

export const ROLE_NAME: Record<Role, string> = {
  customer: "Customer",
  vendor: "Vendor",
  rider: "Rider",
};

export const VEHICLE_NAME: Record<Vehicle, string> = {
  bicycle: "Bicycle",
  motorcycle: "Motorcycle",
  car: "Car",
};
