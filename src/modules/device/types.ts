export interface ICreateDevice {
  body: {
    name: string;
    description: string;
    code: string;
    deviceTypeId: number;
  };
}

export interface IDeviceRequest {
  query: {
    name: string;
    description: string;
  };
}
