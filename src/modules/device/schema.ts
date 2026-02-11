import z from "zod";
import { DeviceTypeSchema } from "../device-types/shema";

export const createDeviceSchema = z.object({
  name: z.string().min(3),
  description: z.string(),
  deviceTypeId: z.number(),
  code: z.string(),
});

export type CreateDeviceInput = z.infer<typeof createDeviceSchema>;

export const updateDeviceSchema = createDeviceSchema.extend({});

export type UpdateDeviceSchema = z.infer<typeof createDeviceSchema>;

export const DeviceSchema = z.object({
  id: z.number(),
  ...createDeviceSchema.shape,
  created_at: z.date(),
  updated_at: z.date(),
});

export const DeviceSchemaWithDeviceTypes = z.object({
  id: z.number(),
  ...createDeviceSchema.shape,
  deviceType: z.lazy(() => DeviceTypeSchema.optional()),
  created_at: z.date(),
  updated_at: z.date(),
});

export type TDeviceSchema = z.infer<typeof DeviceSchema>;
export type TDeviceSchemaWithDeviceTypes = z.infer<
  typeof DeviceSchemaWithDeviceTypes
>;
