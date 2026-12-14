export class ApplianceValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ApplianceValidationError";
  }
}

export class ApplianceNotFoundError extends Error {
  constructor() {
    super("Appliance not found.");
    this.name = "ApplianceNotFoundError";
  }
}
