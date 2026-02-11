import z from "zod";
import { DeviceSchema } from "../device/schema";

export const createDeviceTypeSchema = z.object({
    name: z.string(),
    code: z.string(),
});

export type CreateDeviceTypeInput = z.infer<typeof createDeviceTypeSchema>

export const updateDeviceType = z.object({
    ...createDeviceTypeSchema.shape
})

export type UpdateDeviceTypeInput = z.infer<typeof updateDeviceType>


export const DeviceTypeSchema = z.object({
    id: z.number(),
    ...createDeviceTypeSchema.shape,
    created_at: z.date(),
    updated_at: z.date(),
});

export const DeviceTypeWithDevice = z.object({
    id: z.number(),
    ...createDeviceTypeSchema.shape,
    devices: z.lazy(() =>  DeviceSchema.array().optional()),
})