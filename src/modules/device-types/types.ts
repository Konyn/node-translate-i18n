import { CreateDeviceTypeInput } from "./shema"


export type CreateDeviceTypeRequest = {
    body: CreateDeviceTypeInput
}

export type DeviceTypeRequest = {
    query: {
        name?: string,
        code?: string
    } 
}